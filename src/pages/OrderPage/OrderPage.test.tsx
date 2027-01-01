import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import * as authService from '../../services/authService';
import * as orderService from '../../services/orderService';
import { SessionProvider } from '../../store/session/SessionProvider';
import type { CreateOrderInput } from '../../types/order';
import { OrderPage } from './OrderPage';

const input: CreateOrderInput = {
  lines: [
    {
      productId: 'courage-t-shirt',
      name: 'Courage T-shirt',
      color: 'white',
      size: 'Large',
      quantity: 2,
      price: 90,
    },
  ],
  contact: {
    firstName: 'Sam',
    lastName: 'Lee',
    phone: '+1 555 010 9999',
    email: 'sam@example.com',
  },
  address: {
    country: 'Norway',
    city: 'Oslo',
    street: 'Main street 1',
    postalCode: '0150',
  },
  paymentMethod: 'cash',
  totals: { subtotal: 180, discount: 36, deliveryFee: 15, total: 159 },
  discountPercent: 20,
  promoCode: null,
};
const open = (number: string) =>
  render(
    <MemoryRouter initialEntries={[`/order/${number}`]}>
      <SessionProvider>
        <Routes>
          <Route path="/order/:number" element={<OrderPage />} />
        </Routes>
      </SessionProvider>
    </MemoryRouter>,
  );
const signUp = async (email: string) => {
  await authService.register({ name: 'Sam', email, password: 'test-password-1' });
  return authService.getCurrentUser()!.id;
};
const title = { level: 1, name: 'Thank you for your order' };

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

test('shows everything about the order', async () => {
  const order = await orderService.createOrder(input);
  const { container } = open(order.number);
  expect(await screen.findByRole('heading', title)).toBeInTheDocument();
  expect(screen.getByText(order.number)).toBeInTheDocument();
  const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });
  expect(screen.getByText(date.format(new Date(order.createdAt)))).toBeInTheDocument();
  const items = screen.getByRole('list', { name: 'Order items' });
  for (const text of ['Courage T-shirt', 'Large', 'White', 'Qty 2', '$180']) {
    expect(items).toHaveTextContent(text);
  }
  for (const text of ['Sam Lee', '+1 555 010 9999', 'sam@example.com']) {
    expect(container).toHaveTextContent(text);
  }
  for (const text of ['Main street 1', 'Oslo', '0150', 'Norway']) {
    expect(container).toHaveTextContent(text);
  }
  expect(screen.getByText('Cash on delivery')).toBeInTheDocument();
  const summary = screen.getByRole('region', { name: 'Order Summary' });
  expect(within(summary).getByText('$159')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Continue Shopping' })).toHaveAttribute(
    'href',
    '/',
  );
});

test('names the card payment', async () => {
  const order = await orderService.createOrder({ ...input, paymentMethod: 'card' });
  open(order.number);
  expect(await screen.findByText('Card')).toBeInTheDocument();
});

test('does not know a wrong number', async () => {
  open('SC-000000');
  expect(await screen.findByText('Page not found')).toBeInTheDocument();
});

test('shows the order of a user only to this user', async () => {
  const owner = await signUp('sam@example.com');
  const order = await orderService.createOrder({ ...input, userId: owner });
  const own = open(order.number);
  expect(await screen.findByRole('heading', title)).toBeInTheDocument();
  own.unmount();

  await signUp('ann@example.com');
  const other = open(order.number);
  expect(await screen.findByText('Page not found')).toBeInTheDocument();
  expect(screen.queryByText('Main street 1')).toBeNull();
  other.unmount();

  authService.logout();
  open(order.number);
  expect(await screen.findByText('Page not found')).toBeInTheDocument();
});

test('allows another try when loading fails', async () => {
  const order = await orderService.createOrder(input);
  vi.spyOn(orderService, 'getOrder').mockRejectedValueOnce(new Error('offline'));
  open(order.number);
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByRole('heading', title)).toBeInTheDocument();
});
