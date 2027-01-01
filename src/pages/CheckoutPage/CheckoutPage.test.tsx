import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useParams } from 'react-router';
import * as authService from '../../services/authService';
import * as orderService from '../../services/orderService';
import { CartProvider } from '../../store/cart/CartProvider';
import { SessionProvider } from '../../store/session/SessionProvider';
import { CheckoutPage } from './CheckoutPage';

function Order() {
  return <p>Order {useParams().number}</p>;
}
const open = () =>
  render(
    <MemoryRouter initialEntries={['/checkout']}>
      <SessionProvider>
        <CartProvider>
          <Routes>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/cart" element={<p>Cart here</p>} />
            <Route path="/order/:number" element={<Order />} />
          </Routes>
        </CartProvider>
      </SessionProvider>
    </MemoryRouter>,
  );
const fillCart = (promoCode: string | null = null) =>
  localStorage.setItem(
    'shopco.cart',
    JSON.stringify({
      lines: [
        { productId: 'courage-t-shirt', color: 'white', size: 'Large', quantity: 2 },
      ],
      promoCode,
    }),
  );
const field = (name: string) => screen.getByLabelText(new RegExp(`^${name}`));
const place = () => userEvent.click(screen.getByRole('button', { name: 'Place Order' }));
const fillForm = async () => {
  const values: Record<string, string> = {
    'First name': 'Sam',
    'Last name': 'Lee',
    Phone: '+1 555 010 9999',
    Email: 'sam@example.com',
    Country: 'Norway',
    City: 'Oslo',
    'Street and house': 'Main street 1',
    'Postal code': '0150',
  };
  for (const [name, value] of Object.entries(values)) {
    await userEvent.clear(field(name));
    await userEvent.type(field(name), value);
  }
};

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

test('sends an empty cart back', async () => {
  open();
  expect(await screen.findByText('Cart here')).toBeInTheDocument();
});

test('shows the products and the totals without a promo form', async () => {
  fillCart('SHOP20');
  open();
  expect(
    await screen.findByRole('heading', { level: 1, name: 'CHECKOUT' }),
  ).toBeInTheDocument();
  const items = await screen.findByRole('list', { name: 'Order items' });
  expect(items).toHaveTextContent('Courage T-shirt');
  expect(items).toHaveTextContent('Large');
  expect(items).toHaveTextContent('White');
  const summary = screen.getByRole('region', { name: 'Order Summary' });
  expect(within(summary).getByText('$159')).toBeInTheDocument();
  expect(screen.queryByLabelText('Promo code')).toBeNull();
  expect(screen.queryByRole('button', { name: 'Remove promo code' })).toBeNull();
});

test('asks for the card only when paying by card', async () => {
  fillCart();
  open();
  expect(await screen.findByRole('radio', { name: 'Card' })).toBeChecked();
  expect(field('Card number')).toHaveAttribute('autocomplete', 'cc-number');
  await userEvent.click(screen.getByRole('radio', { name: 'Cash on delivery' }));
  expect(screen.queryByLabelText(/^Card number/)).toBeNull();
});

test('checks every field', async () => {
  fillCart();
  const create = vi.spyOn(orderService, 'createOrder');
  open();
  await screen.findByRole('radio', { name: 'Card' });
  await place();
  expect(field('First name')).toHaveFocus();
  expect(screen.getAllByText('This field is required.')).toHaveLength(11);
  await userEvent.type(field('Card number'), '4242');
  expect(field('Card number')).toHaveAccessibleDescription('Enter a valid card number.');
  expect(create).not.toHaveBeenCalled();
});

test('pays by card, clears the cart and never saves the card', async () => {
  fillCart('SHOP20');
  open();
  await screen.findByRole('radio', { name: 'Card' });
  await fillForm();
  await userEvent.type(field('Card number'), '4242 4242 4242 4242');
  await userEvent.type(field('Expiry date'), '12/40');
  await userEvent.type(field('CVC'), '987');
  await place();
  const text = (await screen.findByText(/^Order SC-\d{6}$/)).textContent ?? '';
  const order = await orderService.getOrder(text.replace('Order ', ''));
  expect(order).toMatchObject({
    paymentMethod: 'card',
    discountPercent: 20,
    totals: { subtotal: 180, discount: 36, deliveryFee: 15, total: 159 },
    contact: { firstName: 'Sam', email: 'sam@example.com' },
    address: { city: 'Oslo', postalCode: '0150' },
    lines: [{ name: 'Courage T-shirt', quantity: 2, price: 90 }],
  });
  expect(JSON.parse(localStorage.getItem('shopco.cart')!)).toEqual({
    lines: [],
    promoCode: null,
  });
  const saved =
    JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage });
  expect(saved.replace(/ /g, '')).not.toContain('4242424242424242');
  expect(saved).not.toContain('12/40');
});

test('fills in the user and uses the personal promo code once', async () => {
  await authService.register({
    name: 'Ann Lee',
    email: 'ann@example.com',
    password: 'test-password-1',
  });
  const user = authService.getCurrentUser()!;
  fillCart(user.promoCode);
  open();
  await screen.findByRole('radio', { name: 'Card' });
  expect(field('First name')).toHaveValue('Ann Lee');
  expect(field('Email')).toHaveValue('ann@example.com');
  await userEvent.click(screen.getByRole('radio', { name: 'Cash on delivery' }));
  await fillForm();
  await place();
  await screen.findByText(/^Order SC-/);
  expect(await orderService.getUserOrders(user.id)).toHaveLength(1);
  expect(authService.getCurrentUser()?.promoUsed).toBe(true);
});

test('keeps the cart and allows another try when saving fails', async () => {
  fillCart();
  vi.spyOn(orderService, 'createOrder').mockRejectedValueOnce(new Error('full'));
  open();
  await userEvent.click(await screen.findByRole('radio', { name: 'Cash on delivery' }));
  await fillForm();
  await place();
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'We could not place your order. Please try again.',
  );
  expect(JSON.parse(localStorage.getItem('shopco.cart')!).lines).toHaveLength(1);
  await place();
  expect(await screen.findByText(/^Order SC-/)).toBeInTheDocument();
});
