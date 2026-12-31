import verifiedIcon from '../../../assets/icons/verified.svg';
import { Rating } from '../../../components/ui/Rating/Rating';
import type { Review } from '../../../types/review';
import styles from './ReviewCard.module.css';

const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

interface ReviewCardProps {
  review: Review;
  showDate?: boolean;
}

export function ReviewCard({ review, showDate = false }: ReviewCardProps) {
  return (
    <article className={styles.card}>
      <Rating value={review.rating} showValue={false} />
      <div className={styles.authorRow}>
        <p className={styles.author}>{review.author}</p>
        {review.verified ? (
          <img src={verifiedIcon} alt="Verified" width={24} height={24} />
        ) : null}
      </div>
      <p className={styles.text}>“{review.text}”</p>
      {showDate ? (
        <p className={styles.date}>
          {`Posted on ${formatter.format(new Date(review.date))}`}
        </p>
      ) : null}
    </article>
  );
}
