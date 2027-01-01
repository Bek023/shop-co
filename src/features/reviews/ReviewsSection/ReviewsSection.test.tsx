import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToastProvider } from '../../../store/toast/ToastProvider';
import type { Review } from '../../../types/review';
import { ReviewsSection } from './ReviewsSection';

const ratings = [5, 4.5, 4, 3.5, 3, 5, 4, 2];
const reviews: Review[] = ratings.map((rating, index) => ({
  id: `r${index}`,
  productId: 'courage',
  author: `Author ${index}`,
  verified: true,
  rating,
  text: `Text ${index}`,
  date: `2023-08-${10 + index}`,
}));

const open = (list = reviews) =>
  render(
    <ToastProvider>
      <ReviewsSection reviews={list} />
    </ToastProvider>,
  );
const authors = () =>
  screen.queryAllByText(/^Author \d$/).map((item) => Number(item.textContent?.slice(7)));
const choose = async (label: string, option: string) => {
  await userEvent.click(screen.getByRole('combobox', { name: label }));
  await userEvent.click(screen.getByRole('option', { name: option }));
};

test('shows the count and the six latest reviews with dates', () => {
  open();
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('All Reviews (8)');
  expect(authors()).toEqual([7, 6, 5, 4, 3, 2]);
  expect(screen.getByText('Posted on August 17, 2023')).toBeInTheDocument();
});

test('loads more and hides the button at the end', async () => {
  open();
  await userEvent.click(screen.getByRole('button', { name: 'Load More Reviews' }));
  expect(authors()).toEqual([7, 6, 5, 4, 3, 2, 1, 0]);
  expect(screen.queryByRole('button', { name: 'Load More Reviews' })).toBeNull();
});

test('sorts the reviews', async () => {
  open();
  await choose('Sort reviews', 'Oldest');
  expect(authors()).toEqual([0, 1, 2, 3, 4, 5]);
  await choose('Sort reviews', 'Highest rated');
  expect(authors()).toEqual([5, 0, 1, 6, 2, 3]);
});

test('filters by the rating', async () => {
  open();
  await choose('Filter by rating', '4 stars');
  expect(authors()).toEqual([6, 2, 1]);
  await choose('Filter by rating', '5 stars');
  expect(authors()).toEqual([5, 0]);
  expect(screen.queryByRole('button', { name: 'Load More Reviews' })).toBeNull();
  await choose('Filter by rating', 'All ratings');
  expect(authors()).toHaveLength(6);
});

test('says when there are no reviews', async () => {
  const { unmount } = open([]);
  expect(screen.getByText('No reviews yet.')).toBeInTheDocument();
  unmount();
  open(reviews.slice(0, 1));
  await choose('Filter by rating', '3 stars');
  expect(screen.getByText('No reviews with this rating.')).toBeInTheDocument();
});

test('explains that writing is not available', async () => {
  open();
  await userEvent.click(screen.getByRole('button', { name: 'Write a Review' }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'Reviews are not available in this demo',
  );
});
