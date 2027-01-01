import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import * as productService from '../../services/productService';
import { HomePage } from './HomePage';

const open = () =>
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
const section = (name: string) => within(screen.getByRole('region', { name }));

afterEach(() => vi.restoreAllMocks());

test('shows the blocks in the right order', async () => {
  open();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/find clothes/i);
  expect(screen.getByRole('region', { name: 'Brands' })).toHaveAttribute('id', 'brands');
  await section('NEW ARRIVALS').findAllByRole('heading', { level: 3 });
  const titles = screen
    .getAllByRole('heading', { level: 2 })
    .map((item) => item.textContent);
  expect(titles).toEqual([
    'NEW ARRIVALS',
    'TOP SELLING',
    'BROWSE BY DRESS STYLE',
    'OUR HAPPY CUSTOMERS',
  ]);
});

test('shows four products in both lists', async () => {
  open();
  for (const [name, href] of [
    ['NEW ARRIVALS', '/category/all?new=1'],
    ['TOP SELLING', '/category/all'],
  ] as const) {
    expect(await section(name).findAllByRole('heading', { level: 3 })).toHaveLength(4);
    expect(section(name).getByRole('link', { name: /view all/i })).toHaveAttribute(
      'href',
      href,
    );
  }
});

test('links to every dress style', () => {
  open();
  const styles = section('BROWSE BY DRESS STYLE');
  for (const name of ['Casual', 'Formal', 'Party', 'Gym']) {
    expect(styles.getByRole('link', { name })).toHaveAttribute(
      'href',
      `/category/${name.toLowerCase()}`,
    );
  }
});

test('shows an error and loads again', async () => {
  const spy = vi
    .spyOn(productService, 'getNewArrivals')
    .mockRejectedValueOnce(new Error('Failed'));
  open();
  const button = await screen.findByRole('button', { name: 'Try again' });
  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  await userEvent.click(button);
  expect(
    await section('NEW ARRIVALS').findAllByRole('heading', { level: 3 }),
  ).toHaveLength(4);
  expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  expect(spy).toHaveBeenCalledTimes(2);
});
