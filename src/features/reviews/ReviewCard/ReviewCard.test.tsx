import { render, screen } from '@testing-library/react';
import type { Review } from '../../../types/review';
import { ReviewCard } from './ReviewCard';

const review: Review = {
  id: 'r1',
  productId: 'p1',
  author: 'Alex M.',
  verified: true,
  rating: 4.5,
  text: 'Great quality and a perfect fit.',
  date: '2023-08-14T00:00:00.000Z',
};

test('shows the author, the text and the verified mark', () => {
  render(<ReviewCard review={review} />);
  expect(screen.getByText('Alex M.')).toBeInTheDocument();
  expect(screen.getByText(/Great quality and a perfect fit\./)).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Verified' })).toBeInTheDocument();
  expect(screen.queryByText(/Posted on/)).toBeNull();
});

test('shows the date in UTC when asked', () => {
  render(<ReviewCard review={review} showDate />);
  expect(screen.getByText('Posted on August 14, 2023')).toBeInTheDocument();
});

test('has no mark for an unverified author', () => {
  render(<ReviewCard review={{ ...review, verified: false }} />);
  expect(screen.queryByRole('img', { name: 'Verified' })).toBeNull();
});
