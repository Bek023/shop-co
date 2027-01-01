import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { products } from '../../data/products';
import * as productService from '../../services/productService';
import { SearchPage } from './SearchPage';

function Address() {
  const { pathname, search } = useLocation();
  return <output data-testid="address">{pathname + search}</output>;
}

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Address />
      <SearchPage />
    </MemoryRouter>,
  );

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => vi.restoreAllMocks());

test('shows the found products and their count', async () => {
  open('/search?q=shirt');
  expect(
    screen.getByRole('heading', { level: 1, name: 'Results for "shirt"' }),
  ).toBeInTheDocument();
  const count = products.filter((item) => /shirt/i.test(item.name)).length;
  expect(await screen.findByText(`Showing 1-9 of ${count} Products`)).toBeInTheDocument();
});

test('keeps the search text when the filters change', async () => {
  open('/search?q=shirt&page=2');
  await screen.findByText(/^Showing/);
  await userEvent.click(screen.getByRole('button', { name: 'Black' }));
  await userEvent.click(screen.getByRole('button', { name: 'Apply Filter' }));
  expect(screen.getByTestId('address')).toHaveTextContent('/search?colors=black&q=shirt');
});

test('shows a link to the catalog when nothing is found', async () => {
  open('/search?q=zzzz');
  expect(
    await screen.findByRole('heading', { name: 'Nothing found' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Browse all products' })).toHaveAttribute(
    'href',
    '/category/all',
  );
});

test.each(['/search?q=s', '/search', '/search?q=%20s%20'])(
  '%s asks for a longer text',
  async (path) => {
    open(path);
    expect(
      await screen.findByText('Type at least 2 characters to search.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Nothing found' })).toBeNull();
    expect(screen.queryAllByRole('article')).toHaveLength(0);
  },
);

test('shows an error and loads again', async () => {
  vi.spyOn(productService, 'getProducts').mockRejectedValueOnce(new Error('Failed'));
  open('/search?q=shirt');
  await userEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  expect(await screen.findByText(/^Showing 1-9/)).toBeInTheDocument();
});
