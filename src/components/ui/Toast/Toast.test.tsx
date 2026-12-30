import { act, fireEvent, render, screen } from '@testing-library/react';
import { Toast } from './Toast';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test('uses a role that fits the variant', () => {
  const { rerender } = render(<Toast message="Added to cart" onClose={() => {}} />);
  expect(screen.getByRole('status')).toHaveTextContent('Added to cart');
  rerender(<Toast message="Failed" variant="error" onClose={() => {}} />);
  expect(screen.getByRole('alert')).toHaveTextContent('Failed');
});

test('closes itself once and a rerender does not restart the timer', () => {
  const first = vi.fn();
  const latest = vi.fn();
  const { rerender } = render(<Toast message="Added" duration={1000} onClose={first} />);
  act(() => vi.advanceTimersByTime(600));
  rerender(<Toast message="Added" duration={1000} onClose={latest} />);
  act(() => vi.advanceTimersByTime(400));
  expect(first).not.toHaveBeenCalled();
  expect(latest).toHaveBeenCalledTimes(1);
  act(() => vi.advanceTimersByTime(5000));
  expect(latest).toHaveBeenCalledTimes(1);
});

test('closes by the button and clears the timer on unmount', () => {
  const onClose = vi.fn();
  const { unmount } = render(<Toast message="Added" onClose={onClose} />);
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(onClose).toHaveBeenCalledTimes(1);
  unmount();
  act(() => vi.advanceTimersByTime(10000));
  expect(onClose).toHaveBeenCalledTimes(1);
});
