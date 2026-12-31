import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { products } from '../../data/products';
import * as productService from '../../services/productService';
import { CategoryPage } from './CategoryPage';

function Address() {
  const { pathname, search } = useLocation();
  return <output data-testid="address">{pathname + search}</output>;
}

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Address />
      <Routes>
        <Route path="/category/:style" element={<CategoryPage />} />
      </Routes>
    </MemoryRouter>,
  );
const address = () => screen.getByTestId('address').textContent;
const total = (count: number) =>
  screen.findByText(new RegExp(`of ${count} Products$`), { selector: '[role="status"]' });

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => vi.restoreAllMocks());

test.each([
  ['/category/casual', 'Casual'],
  ['/category/gym', 'Gym'],
  ['/category/all', 'All Products'],
  ['/category/all?sale=1', 'On Sale'],
  ['/category/all?new=1', 'New Arrivals'],
])('%s has the title %s', async (path, title) => {
  open(path);
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  const crumbs = within(screen.getByRole('navigation', { name: 'Breadcrumb' }));
  expect(crumbs.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  expect(crumbs.getByText(title)).toHaveAttribute('aria-current', 'page');
  await screen.findByText(/^Showing/);
});

test('shows only the products of the style', async () => {
  open('/category/casual');
  expect(
    await total(products.filter((item) => item.style === 'casual').length),
  ).toBeInTheDocument();
});

test('keeps the state in the address', async () => {
  open('/category/all?sort=rating');
  await total(products.length);
  await userEvent.click(screen.getByRole('button', { name: 'Page 2' }));
  expect(address()).toBe('/category/all?sort=rating&page=2');
  await userEvent.click(screen.getByRole('button', { name: 'Black' }));
  await userEvent.click(screen.getByRole('button', { name: 'Apply Filter' }));
  expect(address()).toBe('/category/all?colors=black&sort=rating');
  expect(
    await total(products.filter((item) => item.colors.includes('black')).length),
  ).toBeInTheDocument();
});

test('clears the filters and keeps the sale list', async () => {
  open('/category/all?sale=1&min=1&max=2&colors=red&sort=rating');
  expect(
    await screen.findByRole('heading', { name: 'No products found' }),
  ).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(address()).toBe('/category/all?sale=1&sort=rating');
  expect(screen.queryByRole('heading', { name: 'No products found' })).toBeNull();
});

test('shows an error and loads again', async () => {
  vi.spyOn(productService, 'getProducts').mockRejectedValueOnce(new Error('Failed'));
  open('/category/all');
  await userEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  expect(await total(products.length)).toBeInTheDocument();
  expect(screen.queryByRole('alert')).toBeNull();
});
