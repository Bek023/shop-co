import { useState } from 'react';
import { Button } from '../../../components/ui/Button/Button';
import { Select } from '../../../components/ui/Select/Select';
import { useToast } from '../../../store/toast/useToast';
import type { Review } from '../../../types/review';
import { ReviewCard } from '../ReviewCard/ReviewCard';
import styles from './ReviewsSection.module.css';

const PAGE_SIZE = 6;

const ratingOptions = [
  { value: 'all', label: 'All ratings' },
  { value: '5', label: '5 stars' },
  { value: '4', label: '4 stars' },
  { value: '3', label: '3 stars' },
];

const sortOptions = [
  { value: 'latest', label: 'Latest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'highest', label: 'Highest rated' },
];

interface ReviewsSectionProps {
  reviews: Review[];
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const { showToast } = useToast();
  const [rating, setRating] = useState('all');
  const [sort, setSort] = useState('latest');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const found = reviews
    .filter((review) => rating === 'all' || String(Math.floor(review.rating)) === rating)
    .sort((a, b) => {
      if (sort === 'latest') return b.date.localeCompare(a.date);
      if (sort === 'oldest') return a.date.localeCompare(b.date);
      return b.rating - a.rating || b.date.localeCompare(a.date);
    });
  const shown = found.slice(0, visible);

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h2>
          All Reviews <span className={styles.count}>({reviews.length})</span>
        </h2>
        <div className={styles.controls}>
          <Select
            label="Filter by rating"
            options={ratingOptions}
            value={rating}
            onChange={(value) => {
              setRating(value);
              setVisible(PAGE_SIZE);
            }}
          />
          <Select
            label="Sort reviews"
            options={sortOptions}
            value={sort}
            onChange={(value) => {
              setSort(value);
              setVisible(PAGE_SIZE);
            }}
          />
          <Button
            className={styles.write}
            onClick={() => showToast('Reviews are not available in this demo')}
          >
            Write a Review
          </Button>
        </div>
      </div>
      {found.length === 0 ? (
        <p className={styles.empty}>
          {reviews.length === 0 ? 'No reviews yet.' : 'No reviews with this rating.'}
        </p>
      ) : (
        <>
          <ul className={styles.list}>
            {shown.map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} showDate />
              </li>
            ))}
          </ul>
          {found.length > visible ? (
            <Button
              variant="outline"
              className={styles.more}
              onClick={() => setVisible((prev) => prev + PAGE_SIZE)}
            >
              Load More Reviews
            </Button>
          ) : null}
        </>
      )}
    </div>
  );
}
