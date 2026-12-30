import { render, screen } from '@testing-library/react';
import { Rating } from './Rating';

function countStars(value: number) {
  const { container, unmount } = render(<Rating value={value} />);
  const result = {
    full: container.querySelectorAll('[data-star="full"]').length,
    half: container.querySelectorAll('[data-star="half"]').length,
  };
  unmount();
  return result;
}

test.each([
  [5, 5, 0],
  [4.5, 4, 1],
  [3, 3, 0],
  [0, 0, 0],
  [4.2, 4, 0],
  [4.3, 4, 1],
  [4.8, 5, 0],
  [7, 5, 0],
  [-1, 0, 0],
])('value %s shows %s full and %s half stars', (value, full, half) => {
  expect(countStars(value)).toEqual({ full, half });
});

test('has one accessible label', () => {
  render(<Rating value={4.5} />);
  expect(screen.getByRole('img', { name: 'Rating: 4.5 out of 5' })).toBeInTheDocument();
  expect(screen.getAllByRole('img')).toHaveLength(1);
});

test('shows the value with one decimal and can hide it', () => {
  const { container, rerender } = render(<Rating value={4} />);
  expect(container).toHaveTextContent('4.0/5');
  rerender(<Rating value={4} showValue={false} />);
  expect(container).not.toHaveTextContent('/5');
});
