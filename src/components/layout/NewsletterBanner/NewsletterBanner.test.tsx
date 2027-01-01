import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NewsletterBanner } from './NewsletterBanner';

const field = () => screen.getByRole('textbox', { name: 'Email address' });
const send = () =>
  userEvent.click(screen.getByRole('button', { name: 'Subscribe to Newsletter' }));

beforeEach(() => {
  render(<NewsletterBanner />);
});

test('has the heading and the field', () => {
  expect(
    screen.getByRole('heading', { name: /stay upto date about our latest offers/i }),
  ).toBeInTheDocument();
  expect(field()).toHaveAttribute('placeholder', 'Enter your email address');
  expect(screen.queryByText('Enter a valid email address')).toBeNull();
});

test('shows an error for a wrong email and keeps the text', async () => {
  await send();
  expect(screen.getByText('Enter a valid email address')).toBeVisible();
  await userEvent.type(field(), 'ann@example');
  await send();
  expect(screen.getByText('Enter a valid email address')).toBeVisible();
  expect(field()).toBeInvalid();
  expect(field()).toHaveAccessibleDescription('Enter a valid email address');
  expect(field()).toHaveValue('ann@example');
});

test('thanks for a right email and clears the field', async () => {
  await send();
  await userEvent.type(field(), ' ann@example.com ');
  await send();
  expect(screen.getByRole('status')).toHaveTextContent('Thank you for subscribing!');
  expect(field()).toHaveValue('');
  expect(field()).toBeValid();
  expect(screen.queryByText('Enter a valid email address')).toBeNull();
});
