import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { products } from '../../data/products';
import { reviews } from '../../data/reviews';
import * as productService from '../../services/productService';
import { CartProvider } from '../../store/cart/CartProvider';
import { ToastProvider } from '../../store/toast/ToastProvider';
import { ProductPage } from './ProductPage';

const product = products.find((item) => item.colors.length > 1 && item.sizes.length > 1)!;
const other = products.find((item) => item.id !== product.id && item.sizes.length > 1)!;
const styleName = product.style.charAt(0).toUpperCase() + product.style.slice(1);

const open = (id: string) =>
  render(
    <MemoryRouter initialEntries={[`/product/${id}`]}>
      <CartProvider>
        <ToastProvider>
          <Link to={`/product/${other.id}`}>Go to other</Link>
          <Routes>
            <Route path="/product/:id" element={<ProductPage />} />
          </Routes>
        </ToastProvider>
      </CartProvider>
    </MemoryRouter>,
  );
const title = (name: string) => screen.findByRole('heading', { level: 1, name });

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

test('shows the product with breadcrumbs', async () => {
  open(product.id);
  expect(await title(product.name)).toBeInTheDocument();
  const crumbs = within(screen.getByRole('navigation', { name: 'Breadcrumb' }));
  const links = crumbs.getAllByRole('link');
  expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
    ['Home', '/'],
    ['Shop', '/category/all'],
    [styleName, `/category/${product.style}`],
  ]);
  expect(crumbs.getByText(product.name)).toHaveAttribute('aria-current', 'page');
});

test('opens the reviews first and has details and questions', async () => {
  open(product.id);
  await title(product.name);
  expect(screen.getByRole('tab', { name: 'Rating & Reviews' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  const count = reviews.filter((item) => item.productId === product.id).length;
  expect(
    await screen.findByRole('heading', { name: `All Reviews (${count})` }),
  ).toBeInTheDocument();
  await userEvent.click(screen.getByRole('tab', { name: 'Product Details' }));
  const panel = screen.getByRole('tabpanel');
  expect(panel).toHaveTextContent(product.description);
  expect(panel).toHaveTextContent(product.sizes.join(', '));
  await userEvent.click(screen.getByRole('tab', { name: 'FAQs' }));
  const questions = within(screen.getByRole('tabpanel')).getAllByRole('button');
  expect(questions).toHaveLength(5);
  expect(questions[0]).toHaveAttribute('aria-expanded', 'false');
});

test('shows four other products', async () => {
  open(product.id);
  await title(product.name);
  const related = screen.getByRole('region', { name: 'YOU MIGHT ALSO LIKE' });
  const names = await within(related).findAllByRole('heading', { level: 3 });
  expect(names).toHaveLength(4);
  expect(names.map((item) => item.textContent)).not.toContain(product.name);
});

test('resets the choices for another product', async () => {
  open(product.id);
  await title(product.name);
  await userEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
  const sizes = () => within(screen.getByRole('group', { name: 'Choose Size' }));
  await userEvent.click(sizes().getByRole('button', { name: product.sizes[1] }));
  await userEvent.click(screen.getByRole('link', { name: 'Go to other' }));
  await title(other.name);
  expect(screen.getByRole('group', { name: 'Quantity' })).toHaveTextContent('1');
  expect(sizes().getByRole('button', { pressed: true })).toHaveTextContent(
    other.sizes[0]!,
  );
});

test('shows the not found page for an unknown product', async () => {
  open('nothing');
  expect(
    await screen.findByRole('heading', { name: 'Page not found' }),
  ).toBeInTheDocument();
});

test('shows an error and loads again', async () => {
  vi.spyOn(productService, 'getProduct').mockRejectedValueOnce(new Error('Failed'));
  open(product.id);
  await userEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  expect(await title(product.name)).toBeInTheDocument();
});
