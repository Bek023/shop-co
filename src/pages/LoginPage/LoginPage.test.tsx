import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import * as authService from '../../services/authService';
import { SessionProvider } from '../../store/session/SessionProvider';
import { LoginPage } from './LoginPage';

const open = (from?: unknown) =>
  render(
    <MemoryRouter
      initialEntries={[{ pathname: '/login', state: from ? { from } : null }]}
    >
      <SessionProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<p>Home here</p>} />
          <Route path="/profile" element={<p>Profile here</p>} />
          <Route path="/checkout" element={<p>Checkout here</p>} />
        </Routes>
      </SessionProvider>
    </MemoryRouter>,
  );
const field = (name: string) => screen.getByLabelText(new RegExp(`^${name}`));
const logIn = async (password = 'test-password-1') => {
  await userEvent.type(field('Email'), 'sam@example.com');
  await userEvent.type(field('Password'), password);
  await userEvent.click(screen.getByRole('button', { name: 'Log In' }));
};

beforeEach(async () => {
  localStorage.clear();
  await authService.register({
    name: 'Sam',
    email: 'sam@example.com',
    password: 'test-password-1',
  });
  authService.logout();
});

test('has the right fields and a link to sign up', async () => {
  open();
  expect(screen.getByRole('heading', { level: 1, name: 'Log In' })).toBeInTheDocument();
  expect(field('Email')).toHaveAttribute('autocomplete', 'email');
  expect(field('Password')).toHaveAttribute('autocomplete', 'current-password');
  expect(screen.getByRole('link', { name: 'Sign Up' })).toHaveAttribute(
    'href',
    '/sign-up',
  );
  await userEvent.click(screen.getByRole('button', { name: 'Log In' }));
  expect(field('Email')).toHaveAccessibleDescription('This field is required.');
});

test('shows one message for a wrong email or password', async () => {
  open();
  await logIn('wrong-password');
  expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password');
  expect(authService.getCurrentUser()).toBeNull();
});

test('goes to the homepage', async () => {
  open();
  await logIn();
  expect(await screen.findByText('Home here')).toBeInTheDocument();
});

test('returns to the page that asked to log in', async () => {
  open('/checkout');
  await logIn();
  expect(await screen.findByText('Checkout here')).toBeInTheDocument();
});

test.each(['https://evil.example', '//evil.example', '/\\evil.example', 42])(
  'never leaves the site: %s',
  async (from) => {
    open(from);
    await logIn();
    expect(await screen.findByText('Home here')).toBeInTheDocument();
  },
);

test('sends a signed in user to the profile', async () => {
  await authService.login({ email: 'sam@example.com', password: 'test-password-1' });
  open();
  expect(screen.getByText('Profile here')).toBeInTheDocument();
});
