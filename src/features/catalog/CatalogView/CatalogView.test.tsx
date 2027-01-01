import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { products } from '../../../data/products';
import type { Product } from '../../../types/product';
import { parseCatalogQuery } from '../catalogQuery';
import { CatalogView } from './CatalogView';

const query = (text = '') => parseCatalogQuery(new URLSearchParams(text));
const cards = () =>
  screen.queryAllByRole('heading', { level: 3 }).map((h) => h.textContent);
const names = () => cards().filter((name) => products.some((item) => item.name === name));

const open = (text = '', list: Product[] = products, loading = false) => {
  const onQueryChange = vi.fn();
  render(
    <MemoryRouter>
      <CatalogView
        title="Casual"
        products={list}
        loading={loading}
        query={query(text)}
        onQueryChange={onQueryChange}
        emptyState={<p>Empty here</p>}
      />
    </MemoryRouter>,
  );
  return onQueryChange;
};

const scrollIntoView = vi.fn();
beforeEach(() => {
  scrollIntoView.mockClear();
  Element.prototype.scrollIntoView = scrollIntoView;
});

test('shows the title, the count and nine products', () => {
  open();
  expect(screen.getByRole('heading', { level: 1, name: 'Casual' })).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    `Showing 1-9 of ${products.length} Products`,
  );
  expect(names()).toHaveLength(9);
});

test('filters, sorts and pages the products', () => {
  open('type=t-shirts&sort=price-asc');
  const expected = products
    .filter((item) => item.type === 't-shirts')
    .sort((a, b) => a.price - b.price)
    .slice(0, 9)
    .map((item) => item.name);
  expect(names()).toEqual(expected);
});

test('changes the sorting and goes to the first page', async () => {
  const onQueryChange = open('colors=black&page=2');
  await userEvent.click(screen.getByRole('combobox', { name: 'Sort by' }));
  const options = screen.getAllByRole('option').map((item) => item.textContent);
  expect(options).toEqual([
    'Most Popular',
    'Price: Low to High',
    'Price: High to Low',
    'Rating',
  ]);
  await userEvent.click(screen.getByRole('option', { name: 'Rating' }));
  expect(onQueryChange).toHaveBeenCalledWith({
    ...query('colors=black'),
    sort: 'rating',
    page: 1,
  });
});

test('changes the page and scrolls to the start of the list', async () => {
  const onQueryChange = open('sort=rating');
  await userEvent.click(screen.getByRole('button', { name: 'Page 2' }));
  expect(onQueryChange).toHaveBeenCalledWith(query('sort=rating&page=2'));
  expect(scrollIntoView).toHaveBeenCalledTimes(1);
});

test('opens the filters in a drawer and closes them after apply', async () => {
  const onQueryChange = open('page=2');
  await userEvent.click(screen.getByRole('button', { name: 'Open filters' }));
  const drawer = within(screen.getByRole('dialog', { name: 'Filters' }));
  expect(drawer.getAllByRole('heading', { name: 'Filters' })).toHaveLength(1);
  await userEvent.click(drawer.getByRole('button', { name: 'Jeans' }));
  await userEvent.click(drawer.getByRole('button', { name: 'Apply Filter' }));
  expect(onQueryChange).toHaveBeenCalledWith({ ...query('type=jeans'), page: 1 });
  expect(screen.queryByRole('dialog')).toBeNull();
});

test('shows the empty state without paging', () => {
  open('', []);
  expect(screen.getByText('Empty here')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Showing 0 Products');
  expect(screen.queryByRole('navigation', { name: 'Pagination' })).toBeNull();
});

test('shows nine placeholders while loading', () => {
  open('', [], true);
  expect(screen.queryByText('Empty here')).toBeNull();
  const grid = document.querySelector('ul[aria-busy="true"]');
  expect(grid?.children).toHaveLength(9);
  expect(screen.getByRole('status')).toHaveTextContent('Loading products');
});
