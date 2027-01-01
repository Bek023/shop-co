import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import type { Product } from '../../../types/product';
import { CartItem } from '../CartItem/CartItem';
import { OrderSummary } from './OrderSummary';
import { PromoForm } from './PromoForm';

const totals = { subtotal: 565, discount: 113, deliveryFee: 15, total: 467 };
const value = (term: string) => screen.getByText(term).nextElementSibling;

test('shows the totals', () => {
  render(
    <OrderSummary totals={totals} discountPercent={20}>
      <p>Inside</p>
    </OrderSummary>,
  );
  expect(
    screen.getByRole('heading', { level: 2, name: 'Order Summary' }),
  ).toBeInTheDocument();
  expect(value('Subtotal')).toHaveTextContent('$565');
  expect(value('Discount (-20%)')).toHaveTextContent('-$113');
  expect(value('Delivery Fee')).toHaveTextContent('$15');
  expect(value('Total')).toHaveTextContent('$467');
  expect(screen.getByText('Inside')).toBeInTheDocument();
});

test('has no discount row without a discount', () => {
  render(
    <OrderSummary totals={{ ...totals, discount: 0, total: 580 }} discountPercent={0} />,
  );
  expect(screen.queryByText(/^Discount/)).toBeNull();
});

test('sends the promo code and shows the error', async () => {
  const onApply = vi.fn();
  const props = { appliedCode: null, onApply, onRemove: vi.fn() };
  const { rerender } = render(<PromoForm {...props} error={null} />);
  const field = screen.getByRole('textbox', { name: 'Promo code' });
  await userEvent.type(field, 'shop20{Enter}');
  expect(onApply).toHaveBeenCalledWith('shop20');
  await userEvent.click(screen.getByRole('button', { name: 'Apply' }));
  expect(onApply).toHaveBeenCalledTimes(2);
  rerender(<PromoForm {...props} error="This promo code does not exist." />);
  expect(field).toBeInvalid();
  expect(field).toHaveAccessibleDescription('This promo code does not exist.');
});

test('shows the applied code and removes it', async () => {
  const onRemove = vi.fn();
  render(
    <PromoForm appliedCode="SHOP20" error={null} onApply={vi.fn()} onRemove={onRemove} />,
  );
  expect(screen.getByText('SHOP20')).toBeInTheDocument();
  expect(screen.queryByRole('textbox')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: 'Remove promo code' }));
  expect(onRemove).toHaveBeenCalledTimes(1);
});

test('shows a cart line and changes it', async () => {
  const product: Product = {
    id: 'courage',
    name: 'Courage T-shirt',
    description: '',
    price: 90,
    rating: 4.5,
    reviewCount: 1,
    images: ['/one.webp'],
    colors: ['white'],
    sizes: ['Large'],
    type: 't-shirts',
    style: 'casual',
    isNew: false,
    isTopSelling: false,
  };
  const onQuantityChange = vi.fn();
  const onRemove = vi.fn();
  render(
    <MemoryRouter>
      <CartItem
        product={product}
        color="white"
        size="Large"
        quantity={2}
        onQuantityChange={onQuantityChange}
        onRemove={onRemove}
      />
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: 'Courage T-shirt' })).toHaveAttribute(
    'href',
    '/product/courage',
  );
  expect(screen.getByText('Size:').parentElement).toHaveTextContent('Size: Large');
  expect(screen.getByText('Color:').parentElement).toHaveTextContent('Color: White');
  expect(screen.getByText('$90')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
  expect(onQuantityChange).toHaveBeenCalledWith(3);
  await userEvent.click(screen.getByRole('button', { name: 'Remove Courage T-shirt' }));
  expect(onRemove).toHaveBeenCalledTimes(1);
});
