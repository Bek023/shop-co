import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { products } from '../../data/products';
import * as authService from '../../services/authService';
import * as productService from '../../services/productService';
import { CartProvider } from '../../store/cart/CartProvider';
import { SessionProvider } from '../../store/session/SessionProvider';
import type { PublicUser } from '../../types/user';
import { formatPrice } from '../../utils/price';
import { CartPage } from './CartPage';

const first = products[0]!;
const second = products[1]!;
const line = (id: string, quantity = 1) => ({
  productId: id,
  color: 'white',
  size: 'Large',
  quantity,
});
const user: PublicUser = {
  id: 'u1',
  name: 'Sam',
  email: 'sam@example.com',
  promoCode: 'ABC123',
  promoUsed: false,
  createdAt: '2023-08-14T00:00:00.000Z',
};

const open = (lines: ReturnType<typeof line>[], promoCode: string | null = null) => {
  localStorage.setItem('shopco.cart', JSON.stringify({ lines, promoCode }));
  return render(
    <MemoryRouter>
      <SessionProvider>
        <CartProvider>
          <CartPage />
        </CartProvider>
      </SessionProvider>
    </MemoryRouter>,
  );
};
const value = (term: string) => screen.getByText(term).nextElementSibling?.textContent;
const saved = () =>
  JSON.parse(localStorage.getItem('shopco.cart') ?? '') as { promoCode: string | null };

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

test('shows the lines and the totals', async () => {
  open([line(first.id, 2), line(second.id), line('gone', 5)]);
  expect(
    await screen.findByRole('heading', { level: 1, name: 'YOUR CART' }),
  ).toBeInTheDocument();
  expect(await screen.findByRole('link', { name: first.name })).toBeInTheDocument();
  const list = screen.getByRole('list', { name: 'Cart items' });
  expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  const subtotal = first.price * 2 + second.price;
  expect(value('Subtotal')).toBe(formatPrice(subtotal));
  expect(value('Total')).toBe(formatPrice(subtotal + 15));
  expect(screen.getByRole('link', { name: 'Go to Checkout' })).toHaveAttribute(
    'href',
    '/checkout',
  );
});

test('changes the quantity and removes the lines', async () => {
  open([line(first.id)]);
  await userEvent.click(await screen.findByRole('button', { name: 'Increase quantity' }));
  expect(value('Subtotal')).toBe(formatPrice(first.price * 2));
  await userEvent.click(screen.getByRole('button', { name: `Remove ${first.name}` }));
  expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Go shopping' })).toHaveAttribute(
    'href',
    '/category/all',
  );
  expect(screen.queryByText('Subtotal')).toBeNull();
});

test('applies and removes a promo code', async () => {
  open([line(first.id)]);
  const field = await screen.findByRole('textbox', { name: 'Promo code' });
  await userEvent.type(field, 'nope{Enter}');
  expect(field).toHaveAccessibleDescription('This promo code does not exist.');
  await userEvent.clear(field);
  await userEvent.type(field, 'shop20{Enter}');
  expect(saved().promoCode).toBe('SHOP20');
  expect(value('Discount (-20%)')).toBe(`-${formatPrice(first.price * 0.2)}`);
  await userEvent.click(screen.getByRole('button', { name: 'Remove promo code' }));
  expect(saved().promoCode).toBeNull();
  expect(screen.queryByText(/^Discount/)).toBeNull();
});

test('says that the personal code is used', async () => {
  vi.spyOn(authService, 'getCurrentUser').mockReturnValue({ ...user, promoUsed: true });
  open([line(first.id)]);
  const field = await screen.findByRole('textbox', { name: 'Promo code' });
  await userEvent.type(field, 'abc123{Enter}');
  expect(field).toHaveAccessibleDescription('This promo code has already been used.');
});

test('does not count a personal code of another user', async () => {
  const { unmount } = open([line(first.id)], 'ABC123');
  await screen.findByRole('link', { name: first.name });
  expect(screen.queryByText(/^Discount/)).toBeNull();
  expect(screen.getByRole('textbox', { name: 'Promo code' })).toBeInTheDocument();
  unmount();
  vi.spyOn(authService, 'getCurrentUser').mockReturnValue(user);
  open([line(first.id)], 'ABC123');
  expect(await screen.findByText('Discount (-20%)')).toBeInTheDocument();
});

test('shows an error and loads again', async () => {
  vi.spyOn(productService, 'getProducts').mockRejectedValueOnce(new Error('Failed'));
  open([line(first.id)]);
  await userEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  expect(await screen.findByRole('link', { name: first.name })).toBeInTheDocument();
});
