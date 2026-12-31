import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { products } from '../../../data/products';
import { ProductGrid } from './ProductGrid';

const some = products.slice(0, 3);

test('shows the products as a list', () => {
  render(
    <MemoryRouter>
      <ProductGrid products={some} />
    </MemoryRouter>,
  );
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
  expect(screen.getByRole('list')).not.toHaveAttribute('aria-busy', 'true');
  for (const { name } of some) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
});

test('shows skeletons while loading', () => {
  const { container, rerender } = render(
    <MemoryRouter>
      <ProductGrid products={[]} loading skeletonCount={6} />
    </MemoryRouter>,
  );
  expect(container.querySelector('ul')).toHaveAttribute('aria-busy', 'true');
  expect(container.querySelectorAll('li')).toHaveLength(6);
  expect(screen.queryByRole('link')).toBeNull();
  rerender(
    <MemoryRouter>
      <ProductGrid products={some} loading={false} skeletonCount={6} />
    </MemoryRouter>,
  );
  expect(container.querySelectorAll('li')).toHaveLength(3);
});

test('shows as many skeletons as columns by default', () => {
  const { container } = render(
    <MemoryRouter>
      <ProductGrid products={[]} loading columns={3} />
    </MemoryRouter>,
  );
  expect(container.querySelectorAll('li')).toHaveLength(3);
});
