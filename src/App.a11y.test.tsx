import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from './App';
import { createOrder } from './services/orderService';
import { CartProvider } from './store/cart/CartProvider';
import { SessionProvider } from './store/session/SessionProvider';
import { ToastProvider } from './store/toast/ToastProvider';

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <SessionProvider>
        <CartProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </CartProvider>
      </SessionProvider>
    </MemoryRouter>,
  );
const fillCart = () =>
  localStorage.setItem(
    'shopco.cart',
    JSON.stringify({
      lines: [
        { productId: 'courage-t-shirt', color: 'white', size: 'Large', quantity: 1 },
      ],
      promoCode: null,
    }),
  );
const wait = { timeout: 5000 };
const hasTitle = (title: string) =>
  waitFor(() => expect(document.title).toBe(title), wait);

beforeEach(() => {
  localStorage.clear();
  document.title = 'Old title';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => vi.restoreAllMocks());

test.each([
  ['/', 'SHOP.CO'],
  ['/category/all', 'All Products | SHOP.CO'],
  ['/category/all?sale=1', 'On Sale | SHOP.CO'],
  ['/category/gym', 'Gym | SHOP.CO'],
  ['/search?q=shirt', 'Results for "shirt" | SHOP.CO'],
  ['/product/courage-t-shirt', 'Courage T-shirt | SHOP.CO'],
  ['/cart', 'Cart | SHOP.CO'],
  ['/checkout', 'Checkout | SHOP.CO'],
  ['/sign-up', 'Sign Up | SHOP.CO'],
  ['/login', 'Log In | SHOP.CO'],
  ['/ui', 'UI components | SHOP.CO'],
  ['/nothing/here', 'Page not found | SHOP.CO'],
  ['/product/unknown', 'Page not found | SHOP.CO'],
  ['/order/SC-000000', 'Page not found | SHOP.CO'],
])('%s has one main heading and the title %s', async (path, title) => {
  if (path === '/checkout') fillCart();
  open(path);
  await hasTitle(title);
  expect(await screen.findAllByRole('heading', { level: 1 }, wait)).toHaveLength(1);
});

test('names the order in the title', async () => {
  const order = await createOrder({
    lines: [],
    contact: { firstName: 'Sam', lastName: 'Lee', phone: '1', email: 'sam@example.com' },
    address: { country: 'Norway', city: 'Oslo', street: 'Main 1', postalCode: '0150' },
    paymentMethod: 'cash',
    totals: { subtotal: 0, discount: 0, deliveryFee: 0, total: 0 },
    discountPercent: 0,
    promoCode: null,
  });
  open(`/order/${order.number}`);
  await hasTitle(`Order ${order.number} | SHOP.CO`);
});

test('moves the focus to the main part on a new page only', async () => {
  open('/login');
  await hasTitle('Log In | SHOP.CO');
  const main = screen.getByRole('main');
  expect(main).not.toHaveFocus();
  await userEvent.click(screen.getByRole('link', { name: 'Cart, 0 items' }));
  await hasTitle('Cart | SHOP.CO');
  expect(main).toHaveFocus();
});

test('moves the focus after a search, also from the search page', async () => {
  open('/cart');
  await hasTitle('Cart | SHOP.CO');
  await userEvent.type(screen.getByRole('searchbox'), 'shirt{Enter}');
  await hasTitle('Results for "shirt" | SHOP.CO');
  expect(screen.getByRole('main')).toHaveFocus();
  await userEvent.clear(screen.getByRole('searchbox'));
  await userEvent.type(screen.getByRole('searchbox'), 'jeans{Enter}');
  await hasTitle('Results for "jeans" | SHOP.CO');
  expect(screen.getByRole('main')).toHaveFocus();
});

test('keeps the focus when only the page of the catalog changes', async () => {
  open('/category/all');
  const next = await screen.findByRole('button', { name: 'Page 2' }, wait);
  await userEvent.click(next);
  expect(screen.getByRole('main')).not.toHaveFocus();
});
