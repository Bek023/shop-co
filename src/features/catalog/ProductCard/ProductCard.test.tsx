import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import type { Product } from '../../../types/product';
import { ProductCard } from './ProductCard';

const product: Product = {
  id: 'sleeve-striped-t-shirt',
  name: 'Sleeve Striped T-shirt',
  description: '',
  price: 130,
  oldPrice: 160,
  rating: 4.5,
  reviewCount: 6,
  images: ['/shirt.webp', '/back.webp'],
  colors: [],
  sizes: [],
  type: 't-shirts',
  style: 'casual',
  isNew: true,
  isTopSelling: false,
};

function renderCard(value: Product) {
  return render(
    <MemoryRouter>
      <ProductCard product={value} />
    </MemoryRouter>,
  );
}

test('is one link to the product page', () => {
  renderCard(product);
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(screen.getByRole('link')).toHaveAttribute(
    'href',
    '/product/sleeve-striped-t-shirt',
  );
});

test('shows the first image, name and rating', () => {
  renderCard(product);
  const image = screen.getByRole('img', { name: 'Sleeve Striped T-shirt' });
  expect(image).toHaveAttribute('src', '/shirt.webp');
  expect(image).toHaveAttribute('loading', 'lazy');
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
    'Sleeve Striped T-shirt',
  );
  expect(screen.getByRole('img', { name: 'Rating: 4.5 out of 5' })).toBeInTheDocument();
});

test('shows the old price and the calculated discount', () => {
  renderCard(product);
  expect(screen.getByText('$130')).toBeInTheDocument();
  expect(screen.getByText('$160').tagName).toBe('DEL');
  expect(screen.getByText('-19%')).toBeInTheDocument();
});

test('shows only the current price without a discount', () => {
  const { container } = renderCard({ ...product, oldPrice: undefined });
  expect(screen.getByText('$130')).toBeInTheDocument();
  expect(container.querySelector('del')).toBeNull();
  expect(container).not.toHaveTextContent('%');
});
