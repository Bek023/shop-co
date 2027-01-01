import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router';
import { App } from './App';
import { CartProvider } from './store/cart/CartProvider';
import { SessionProvider } from './store/session/SessionProvider';

function Go() {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => navigate('/cart')}>
      Go to cart
    </button>
  );
}

function open(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <SessionProvider>
        <CartProvider>
          <Go />
          <App />
        </CartProvider>
      </SessionProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

test('has a skip link, one main and an accessible loading state', async () => {
  const { container } = open('/ui');
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
    'href',
    '#main',
  );
  expect(await screen.findByRole('heading', { name: 'Toast' })).toBeInTheDocument();
  expect(container.querySelectorAll('main')).toHaveLength(1);
  expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
});

test('shows the not found page for an unknown address', async () => {
  open('/nothing/here');
  expect(
    await screen.findByRole('heading', { name: 'Page not found' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Go to homepage' })).toHaveAttribute(
    'href',
    '/',
  );
});

test('shows the not found page for an unknown style', async () => {
  open('/category/unknown');
  expect(
    await screen.findByRole('heading', { name: 'Page not found' }),
  ).toBeInTheDocument();
});

test.each([
  '/',
  '/category/all',
  '/category/gym',
  '/search?q=shirt',
  '/cart',
  '/sign-up',
])('opens %s', async (path) => {
  open(path);
  await waitFor(() => expect(screen.getByRole('main')).not.toBeEmptyDOMElement());
  await screen.findAllByRole('heading');
  expect(screen.queryByRole('heading', { name: 'Page not found' })).toBeNull();
});

test('scrolls to the top on a new page', async () => {
  open('/ui');
  await screen.findByRole('heading', { name: 'Toast' });
  vi.mocked(window.scrollTo).mockClear();
  await userEvent.click(screen.getByRole('button', { name: 'Go to cart' }));
  await waitFor(() => expect(window.scrollTo).toHaveBeenCalled());
});
