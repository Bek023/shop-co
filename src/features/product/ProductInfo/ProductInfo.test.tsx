import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartProvider } from '../../../store/cart/CartProvider';
import { useCart } from '../../../store/cart/useCart';
import { ToastProvider } from '../../../store/toast/ToastProvider';
import { useToast } from '../../../store/toast/useToast';
import type { Product } from '../../../types/product';
import { ProductInfo } from './ProductInfo';

const product: Product = {
  id: 'courage',
  name: 'Courage T-shirt',
  description: 'Soft cotton for every day.',
  price: 90,
  oldPrice: 120,
  rating: 4.5,
  reviewCount: 12,
  images: ['/one.webp'],
  colors: ['orange', 'white'],
  sizes: ['Small', 'Large'],
  type: 't-shirts',
  style: 'casual',
  isNew: true,
  isTopSelling: true,
};

function Lines() {
  return <output data-testid="lines">{JSON.stringify(useCart().lines)}</output>;
}

const open = (item = product) =>
  render(
    <CartProvider>
      <ToastProvider>
        <ProductInfo product={item} />
        <Lines />
      </ToastProvider>
    </CartProvider>,
  );
const lines = () => JSON.parse(screen.getByTestId('lines').textContent ?? '') as unknown;
const group = (name: string) => within(screen.getByRole('group', { name }));
const pressed = (name: string) =>
  group(name)
    .getAllByRole('button', { pressed: true })
    .map((item) => item.getAttribute('aria-label') ?? item.textContent);

beforeEach(() => localStorage.clear());

test('shows the product and picks the first color and size', () => {
  open();
  expect(
    screen.getByRole('heading', { level: 1, name: 'Courage T-shirt' }),
  ).toBeInTheDocument();
  for (const text of ['$90', '$120', '-25%', 'Soft cotton for every day.']) {
    expect(screen.getByText(text)).toBeInTheDocument();
  }
  expect(group('Select Colors').getAllByRole('button')).toHaveLength(2);
  expect(pressed('Select Colors')).toEqual(['Orange']);
  expect(pressed('Choose Size')).toEqual(['Small']);
});

test('has no old price without a discount', () => {
  const { oldPrice, ...rest } = product;
  open(rest);
  expect(screen.queryByText(`$${oldPrice}`)).toBeNull();
  expect(screen.queryByText(/%$/)).toBeNull();
});

test('adds the chosen variant to the cart and tells about it', async () => {
  open();
  await userEvent.click(screen.getByRole('button', { name: 'White' }));
  await userEvent.click(screen.getByRole('button', { name: 'Large' }));
  await userEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
  expect(pressed('Select Colors')).toEqual(['White']);
  await userEvent.click(screen.getByRole('button', { name: 'Add to Cart' }));
  expect(lines()).toEqual([
    { productId: 'courage', color: 'white', size: 'Large', quantity: 2 },
  ]);
  expect(screen.getByRole('status')).toHaveTextContent('Added to cart');
});

test('shows one toast at a time and restarts it for the same message', () => {
  vi.useFakeTimers();
  function Buttons() {
    const { showToast } = useToast();
    return (
      <>
        <button onClick={() => showToast('First')}>one</button>
        <button onClick={() => showToast('Second', 'error')}>two</button>
      </>
    );
  }
  render(
    <ToastProvider>
      <Buttons />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByText('one'));
  act(() => vi.advanceTimersByTime(3000));
  fireEvent.click(screen.getByText('one'));
  act(() => vi.advanceTimersByTime(3000));
  expect(screen.getAllByRole('status')).toHaveLength(1);
  fireEvent.click(screen.getByText('two'));
  expect(screen.queryByRole('status')).toBeNull();
  expect(screen.getByRole('alert')).toHaveTextContent('Second');
  act(() => vi.advanceTimersByTime(4100));
  expect(screen.queryByRole('alert')).toBeNull();
  vi.useRealTimers();
});
