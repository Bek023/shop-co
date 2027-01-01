import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { CartProvider } from '../../../store/cart/CartProvider';
import { SessionProvider } from '../../../store/session/SessionProvider';
import { Header } from '../Header/Header';

function Address() {
  const { pathname, search } = useLocation();
  return <p data-testid="address">{pathname + search}</p>;
}

beforeEach(() => {
  localStorage.clear();
  render(
    <MemoryRouter>
      <SessionProvider>
        <CartProvider>
          <Header />
          <Address />
        </CartProvider>
      </SessionProvider>
    </MemoryRouter>,
  );
});

test('opens the menu and closes it after a click on a link', async () => {
  const burger = screen.getByRole('button', { name: 'Open menu' });
  await userEvent.click(burger);
  const menu = within(screen.getByRole('dialog', { name: 'Menu' }));
  for (const name of [
    'Casual',
    'Formal',
    'Party',
    'Gym',
    'All products',
    'On Sale',
    'New Arrivals',
    'Brands',
  ]) {
    expect(menu.getByRole('link', { name })).toBeInTheDocument();
  }
  await userEvent.click(menu.getByRole('link', { name: 'On Sale' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.getByTestId('address')).toHaveTextContent('/category/all?sale=1');
});

test('opens the mobile search with the focus in the field', async () => {
  const toggle = screen.getByRole('button', { name: 'Search' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getAllByRole('searchbox')).toHaveLength(1);
  await userEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const fields = screen.getAllByRole('searchbox');
  expect(fields).toHaveLength(2);
  expect(fields).toContain(document.activeElement);
  await userEvent.keyboard('jeans{Enter}');
  expect(screen.getByTestId('address')).toHaveTextContent('/search?q=jeans');
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
