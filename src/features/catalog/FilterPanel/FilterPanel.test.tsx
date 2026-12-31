import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { parseCatalogQuery } from '../catalogQuery';
import { FilterPanel } from './FilterPanel';

const query = (text = '') => parseCatalogQuery(new URLSearchParams(text));
const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));
const apply = () => press('Apply Filter');
const open = (text = '') => {
  const onApply = vi.fn();
  const view = render(<FilterPanel query={query(text)} onApply={onApply} />);
  return { onApply, ...view };
};

test('has all the groups', () => {
  open();
  for (const name of ['Filters', 'Price', 'Colors', 'Size', 'Dress Style']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
  for (const name of ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans', 'Gym']) {
    expect(screen.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'false');
  }
  const colors = within(screen.getByRole('group', { name: 'Colors' }));
  expect(colors.getAllByRole('button')).toHaveLength(10);
  const sizes = within(screen.getByRole('group', { name: 'Size' }));
  expect(sizes.getAllByRole('button')).toHaveLength(9);
});

test('hides the header when asked', () => {
  render(<FilterPanel query={query()} onApply={vi.fn()} showHeader={false} />);
  expect(screen.queryByRole('heading', { name: 'Filters' })).toBeNull();
});

test('gives the changes only after apply and goes to the first page', async () => {
  const { onApply } = open('q=shirt&sort=rating&page=3');
  await press('Jeans');
  await press('Blue');
  await press('Red');
  await press('Large');
  await press('Casual');
  await press('Gym');
  fireEvent.change(screen.getByRole('slider', { name: 'Minimum' }), {
    target: { value: '50' },
  });
  expect(onApply).not.toHaveBeenCalled();
  await apply();
  expect(onApply).toHaveBeenCalledTimes(1);
  expect(onApply).toHaveBeenCalledWith({
    ...query('q=shirt&sort=rating'),
    type: 'jeans',
    minPrice: 50,
    colors: ['blue', 'red'],
    sizes: ['Large'],
    styles: ['casual', 'gym'],
    page: 1,
  });
});

test('shows the current query and clears a choice after a second press', async () => {
  const { onApply } = open('type=shirts&min=50&max=200&colors=red&styles=party');
  expect(screen.getByRole('button', { name: 'Shirts' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(screen.getByRole('button', { name: 'Red' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(screen.getByRole('slider', { name: 'Maximum' })).toHaveValue('200');
  await press('Shirts');
  await press('Red');
  await press('Party');
  fireEvent.change(screen.getByRole('slider', { name: 'Minimum' }), {
    target: { value: '0' },
  });
  fireEvent.change(screen.getByRole('slider', { name: 'Maximum' }), {
    target: { value: '250' },
  });
  await apply();
  const result = onApply.mock.calls[0]?.[0];
  expect(result).toMatchObject({ colors: [], styles: [], page: 1 });
  expect(result.type).toBeUndefined();
  expect(result.minPrice).toBeUndefined();
  expect(result.maxPrice).toBeUndefined();
});

test('takes a new query from outside', async () => {
  const { onApply, rerender } = open('type=shirts');
  await press('Jeans');
  rerender(<FilterPanel query={query('type=shorts')} onApply={onApply} />);
  expect(screen.getByRole('button', { name: 'Shorts' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(screen.getByRole('button', { name: 'Jeans' })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});
