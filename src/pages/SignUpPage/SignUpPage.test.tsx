import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import * as authService from '../../services/authService';
import { SessionProvider } from '../../store/session/SessionProvider';
import { ToastProvider } from '../../store/toast/ToastProvider';
import { SignUpPage } from './SignUpPage';

const open = () =>
  render(
    <MemoryRouter initialEntries={['/sign-up']}>
      <SessionProvider>
        <ToastProvider>
          <Routes>
            <Route path="/sign-up" element={<SignUpPage />} />
            <Route path="/profile" element={<p>Profile here</p>} />
          </Routes>
        </ToastProvider>
      </SessionProvider>
    </MemoryRouter>,
  );
const field = (name: string) => screen.getByLabelText(new RegExp(`^${name}`));
const create = () =>
  userEvent.click(screen.getByRole('button', { name: 'Create Account' }));
const fill = async () => {
  await userEvent.type(field('Name'), 'Sam');
  await userEvent.type(field('Email'), 'sam@example.com');
  await userEvent.type(field('Password'), 'test-password-1');
  await userEvent.type(field('Confirm password'), 'test-password-1');
  await userEvent.click(screen.getByRole('checkbox', { name: /I agree to the terms/ }));
};

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

test('has the right fields and a link to log in', () => {
  open();
  expect(screen.getByRole('heading', { level: 1, name: 'Sign Up' })).toBeInTheDocument();
  expect(field('Name')).toHaveAttribute('autocomplete', 'name');
  expect(field('Email')).toHaveAttribute('autocomplete', 'email');
  expect(field('Password')).toHaveAttribute('autocomplete', 'new-password');
  expect(field('Confirm password')).toHaveAttribute('autocomplete', 'new-password');
  expect(screen.getByRole('link', { name: 'Log In' })).toHaveAttribute('href', '/login');
});

test('checks the fields', async () => {
  open();
  await create();
  expect(field('Name')).toHaveFocus();
  expect(field('Name')).toHaveAccessibleDescription('This field is required.');
  expect(screen.getByRole('checkbox')).toHaveAccessibleDescription(
    'Please accept the terms.',
  );
  await userEvent.type(field('Email'), 'sam');
  expect(field('Email')).toHaveAccessibleDescription('Enter a valid email address.');
  await userEvent.type(field('Password'), 'short');
  expect(field('Password')).toHaveAccessibleDescription('Use at least 8 characters.');
  await userEvent.type(field('Confirm password'), 'other');
  expect(field('Confirm password')).toHaveAccessibleDescription(
    'The passwords do not match.',
  );
});

test('creates the account and shows the promo code', async () => {
  open();
  await fill();
  await create();
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Welcome, Sam!' }),
  ).toBeInTheDocument();
  const code = authService.getCurrentUser()?.promoCode ?? 'missing';
  expect(screen.getByText(code)).toBeInTheDocument();
  expect(screen.queryByText('Profile here')).toBeNull();
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Copy' }));
  expect(await navigator.clipboard.readText()).toBe(code);
  expect(await screen.findByRole('status')).toHaveTextContent('Promo code copied');
  expect(screen.getByRole('link', { name: 'Start shopping' })).toHaveAttribute(
    'href',
    '/category/all',
  );
});

test('shows that the email is taken', async () => {
  await authService.register({
    name: 'Ann',
    email: 'sam@example.com',
    password: 'test-password-2',
  });
  authService.logout();
  open();
  await fill();
  await create();
  expect(
    await screen.findByText('This email is already registered.'),
  ).toBeInTheDocument();
  expect(field('Email')).toHaveAccessibleDescription('This email is already registered.');
});

test('sends a signed in user to the profile', async () => {
  await authService.register({
    name: 'Ann',
    email: 'ann@example.com',
    password: 'test-password-2',
  });
  open();
  expect(screen.getByText('Profile here')).toBeInTheDocument();
});
