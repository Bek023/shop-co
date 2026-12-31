import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { SessionProvider } from '../../../store/session/SessionProvider';
import { useSession } from '../../../store/session/useSession';
import { TopBanner } from './TopBanner';

let session: ReturnType<typeof useSession>;
function Probe() {
  session = useSession();
  return null;
}
const open = () =>
  render(
    <MemoryRouter>
      <SessionProvider>
        <Probe />
        <TopBanner />
      </SessionProvider>
    </MemoryRouter>,
  );

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

test('invites a guest to sign up', () => {
  open();
  expect(screen.getByText(/Sign up and get 20% off to your first order/)).toBeVisible();
  expect(screen.getByRole('link', { name: 'Sign Up Now' })).toHaveAttribute(
    'href',
    '/sign-up',
  );
});

test('stays closed during the session', async () => {
  const { unmount } = open();
  await userEvent.click(screen.getByRole('button', { name: 'Close banner' }));
  expect(screen.queryByRole('link', { name: 'Sign Up Now' })).toBeNull();
  unmount();
  open();
  expect(screen.queryByRole('link', { name: 'Sign Up Now' })).toBeNull();
});

test('is hidden for a signed in user', async () => {
  open();
  await act(async () =>
    session.register({
      name: 'Ann',
      email: 'ann@example.com',
      password: 'test-password-1',
    }),
  );
  expect(screen.queryByRole('link', { name: 'Sign Up Now' })).toBeNull();
});
