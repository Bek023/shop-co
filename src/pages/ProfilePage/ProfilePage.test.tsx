import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { RequireAuth } from '../../components/layout/RequireAuth';
import * as authService from '../../services/authService';
import { createOrder } from '../../services/orderService';
import { SessionProvider } from '../../store/session/SessionProvider';
import { ProfilePage } from './ProfilePage';

function Login() {
  const location = useLocation();
  return <p>Login from {(location.state as { from?: string } | null)?.from}</p>;
}
const open = () =>
  render(
    <MemoryRouter initialEntries={['/profile']}>
      <SessionProvider>
        <Routes>
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<p>Home here</p>} />
        </Routes>
      </SessionProvider>
    </MemoryRouter>,
  );
const signUp = async () => {
  await authService.register({
    name: 'Sam',
    email: 'sam@example.com',
    password: 'test-password-1',
  });
  return authService.getCurrentUser()!;
};
const order = (userId: string) =>
  createOrder({
    userId,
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
    totals: { subtotal: 180, discount: 0, deliveryFee: 15, total: 195 },
    discountPercent: 0,
    promoCode: null,
  });

beforeEach(() => localStorage.clear());

test('asks a guest to log in and remembers the page', () => {
  open();
  expect(screen.getByText('Login from /profile')).toBeInTheDocument();
});

test('shows the user and the unused promo code', async () => {
  const user = await signUp();
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'My Profile' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Sam')).toBeInTheDocument();
  expect(screen.getByText('sam@example.com')).toBeInTheDocument();
  expect(screen.getByText(user.promoCode)).toBeInTheDocument();
  expect(await screen.findByText('You have no orders yet')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Start shopping' })).toHaveAttribute(
    'href',
    '/category/all',
  );
});

test('hides the used promo code', async () => {
  const user = await signUp();
  authService.markPromoUsed(user.id);
  open();
  expect(await screen.findByText('You have no orders yet')).toBeInTheDocument();
  expect(screen.queryByText(user.promoCode)).toBeNull();
});

test('lists only the orders of the user', async () => {
  const user = await signUp();
  const mine = await order(user.id);
  const other = await order('someone-else');
  open();
  const link = await screen.findByRole('link', { name: mine.number });
  expect(link).toHaveAttribute('href', `/order/${mine.number}`);
  const row = within(screen.getByRole('table', { name: 'Order history' })).getAllByRole(
    'row',
  )[1]!;
  expect(row).toHaveTextContent('$195');
  expect(row).toHaveTextContent('Processing');
  expect(row).toHaveTextContent(String(new Date(mine.createdAt).getFullYear()));
  expect(screen.queryByText(other.number)).toBeNull();
});

test('logs out to the homepage', async () => {
  await signUp();
  open();
  await userEvent.click(screen.getByRole('button', { name: 'Log Out' }));
  expect(await screen.findByText('Home here')).toBeInTheDocument();
  expect(authService.getCurrentUser()).toBeNull();
});
