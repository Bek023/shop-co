import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { CartProvider } from '../../../store/cart/CartProvider';
import { useCart } from '../../../store/cart/useCart';
import { SessionProvider } from '../../../store/session/SessionProvider';
import { useSession } from '../../../store/session/useSession';
import { Header } from './Header';

let session: ReturnType<typeof useSession>;
let cart: ReturnType<typeof useCart>;
function Probe() {
  session = useSession();
  cart = useCart();
  const { pathname, search } = useLocation();
  return <p data-testid="address">{pathname + search}</p>;
}
function open(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <SessionProvider>
        <CartProvider>
          <Header />
          <Probe />
        </CartProvider>
      </SessionProvider>
    </MemoryRouter>,
  );
}
const desktopNav = () => within(screen.getByRole('navigation', { name: 'Main' }));
const address = () => screen.getByTestId('address').textContent;

beforeEach(() => localStorage.clear());

test('has the logo and the menu links', () => {
  open();
  expect(screen.getByRole('link', { name: 'SHOP.CO' })).toHaveAttribute('href', '/');
  const links = [
    ['On Sale', '/category/all?sale=1'],
    ['New Arrivals', '/category/all?new=1'],
    ['Brands', '/#brands'],
  ];
  for (const [name, href] of links) {
    expect(desktopNav().getByRole('link', { name })).toHaveAttribute('href', href);
  }
});

test('opens and closes the shop list', async () => {
  open();
  const shop = desktopNav().getByRole('button', { name: 'Shop' });
  expect(shop).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(shop);
  expect(shop).toHaveAttribute('aria-expanded', 'true');
  expect(desktopNav().getByRole('link', { name: 'All products' })).toHaveAttribute(
    'href',
    '/category/all',
  );
  await userEvent.keyboard('{Escape}');
  expect(shop).toHaveAttribute('aria-expanded', 'false');
  expect(shop).toHaveFocus();
  await userEvent.click(shop);
  await userEvent.click(screen.getByTestId('address'));
  expect(shop).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(shop);
  await userEvent.click(desktopNav().getByRole('link', { name: 'Gym' }));
  expect(address()).toBe('/category/gym');
  expect(shop).toHaveAttribute('aria-expanded', 'false');
});

test('searches from two characters', async () => {
  open();
  const field = within(screen.getByRole('search')).getByRole('searchbox', {
    name: 'Search for products',
  });
  await userEvent.type(field, ' a {Enter}');
  expect(address()).toBe('/');
  await userEvent.clear(field);
  await userEvent.type(field, ' blue shirt {Enter}');
  expect(new URLSearchParams(address()?.split('?')[1]).get('q')).toBe('blue shirt');
  expect(address()).toMatch(/^\/search\?/);
});

test('fills the field from the address', () => {
  open('/search?q=jeans');
  expect(screen.getByRole('searchbox')).toHaveValue('jeans');
});

test('shows the number of items and the profile link', async () => {
  open();
  expect(screen.getByRole('link', { name: 'Cart, 0 items' })).toHaveAttribute(
    'href',
    '/cart',
  );
  expect(screen.queryByText('0')).toBeNull();
  act(() => cart.add({ productId: 'a', color: 'red', size: 'Small', quantity: 1 }));
  expect(screen.getByRole('link', { name: 'Cart, 1 item' })).toBeInTheDocument();
  act(() => cart.add({ productId: 'a', color: 'red', size: 'Small', quantity: 2 }));
  expect(screen.getByRole('link', { name: 'Cart, 3 items' })).toHaveTextContent('3');
  expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login');
  await act(async () =>
    session.register({
      name: 'Ann',
      email: 'ann@example.com',
      password: 'test-password-1',
    }),
  );
  expect(screen.getByRole('link', { name: 'Profile' })).toHaveAttribute(
    'href',
    '/profile',
  );
});
