import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Breadcrumbs } from './Breadcrumbs';

test('shows links and the current page', () => {
  render(
    <MemoryRouter>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/category/all' },
          { label: 'Casual' },
        ]}
      />
    </MemoryRouter>,
  );
  const nav = within(screen.getByRole('navigation', { name: 'Breadcrumb' }));
  expect(nav.getAllByRole('listitem')).toHaveLength(3);
  expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  expect(nav.getByRole('link', { name: 'Shop' })).toHaveAttribute(
    'href',
    '/category/all',
  );
  expect(nav.getByText('Casual')).toHaveAttribute('aria-current', 'page');
  expect(nav.getAllByRole('link')).toHaveLength(2);
});

test('never links the last item', () => {
  render(
    <MemoryRouter>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Cart', to: '/cart' },
        ]}
      />
    </MemoryRouter>,
  );
  expect(screen.queryByRole('link', { name: 'Cart' })).toBeNull();
  expect(screen.getByText('Cart')).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
});
