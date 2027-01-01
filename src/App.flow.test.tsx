import { StrictMode } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from './App';
import { CartProvider } from './store/cart/CartProvider';
import { SessionProvider } from './store/session/SessionProvider';
import { ToastProvider } from './store/toast/ToastProvider';

const password = 'test-password-1';
const wait = { timeout: 5000 };
const open = () =>
  render(
    <StrictMode>
      <MemoryRouter>
        <SessionProvider>
          <CartProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </CartProvider>
        </SessionProvider>
      </MemoryRouter>
    </StrictMode>,
  );
const main = () => within(screen.getByRole('main'));
const title = (name: string | RegExp) =>
  screen.findByRole('heading', { level: 1, name }, wait);
const press = (name: string) => userEvent.click(main().getByRole('button', { name }));
const fill = async (values: Record<string, string>) => {
  for (const [name, value] of Object.entries(values)) {
    const input = main().getByLabelText(new RegExp(`^${name}( \\*)?$`));
    await userEvent.clear(input);
    await userEvent.type(input, value);
  }
};
const header = async (name: string) =>
  userEvent.click(
    await within(screen.getByRole('banner')).findByRole('link', { name }, wait),
  );

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

test('a new customer signs up, buys with the promo code and finds the order later', async () => {
  open();

  await userEvent.click(screen.getByRole('link', { name: 'Sign Up Now' }));
  await title('Sign Up');
  await fill({
    Name: 'Sam',
    Email: 'sam@example.com',
    Password: password,
    'Confirm password': password,
  });
  await userEvent.click(main().getByRole('checkbox'));
  await press('Create Account');
  await title('Welcome, Sam!');
  const code = main().getByText(/^WELCOME-[A-Z0-9]{6}$/).textContent ?? '';

  const search = within(screen.getByRole('banner')).getByRole('searchbox');
  await userEvent.type(search, 'courage{Enter}');
  await userEvent.click(
    await main().findByRole('link', { name: /Courage T-shirt/ }, wait),
  );
  await title('Courage T-shirt');
  await press('Large');
  await press('Increase quantity');
  await press('Add to Cart');

  await header('Cart, 2 items');
  await title('YOUR CART');
  await userEvent.type(await main().findByLabelText('Promo code', {}, wait), code);
  await press('Apply');
  expect(await main().findByText('$159')).toBeInTheDocument();

  await userEvent.click(main().getByRole('link', { name: 'Go to Checkout' }));
  await title('CHECKOUT');
  await main().findByRole('radio', { name: 'Card' }, wait);
  await fill({
    'Last name': 'Lee',
    Phone: '+1 555 010 9999',
    Country: 'Norway',
    City: 'Oslo',
    'Street and house': 'Main street 1',
    'Postal code': '0150',
    'Card number': '4242 4242 4242 4242',
    'Expiry date': '12/40',
    CVC: '987',
  });
  await press('Place Order');
  await title('Thank you for your order');
  const number = main().getByText(/^SC-\d{6}$/).textContent ?? '';
  expect(main().getByText('$159')).toBeInTheDocument();

  await header('Profile');
  await title('My Profile');
  expect(await main().findByRole('link', { name: number })).toBeInTheDocument();
  expect(main().queryByText(code)).toBeNull();

  await press('Log Out');
  await userEvent.click(await screen.findByRole('link', { name: 'Log in' }));
  await title('Log In');
  await fill({ Email: 'sam@example.com', Password: password });
  await press('Log In');
  await header('Profile');
  await title('My Profile');
  await userEvent.click(await main().findByRole('link', { name: number }));
  await title('Thank you for your order');
  expect(main().getByText('Main street 1')).toBeInTheDocument();

  await header('Cart, 0 items');
  expect(await main().findByText('Your cart is empty')).toBeInTheDocument();
}, 30000);
