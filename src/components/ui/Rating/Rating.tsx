import starIcon from '../../../assets/icons/star.svg';
import starHalfIcon from '../../../assets/icons/star-half.svg';
import styles from './Rating.module.css';

interface RatingProps {
  value: number;
  showValue?: boolean;
}

export function Rating({ value, showValue = true }: RatingProps) {
  const clamped = Math.min(5, Math.max(0, value));
  const rounded = Math.round(clamped * 2) / 2;
  const fullCount = Math.floor(rounded);
  const hasHalf = rounded % 1 !== 0;

  return (
    <span className={styles.rating}>
      <span
        className={styles.stars}
        role="img"
        aria-label={`Rating: ${clamped} out of 5`}
      >
        {Array.from({ length: fullCount }, (_, index) => (
          <img
            key={index}
            className={styles.star}
            src={starIcon}
            alt=""
            data-star="full"
          />
        ))}
        {hasHalf ? (
          <img className={styles.star} src={starHalfIcon} alt="" data-star="half" />
        ) : null}
      </span>
      {showValue ? (
        <span className={styles.value} aria-hidden="true">
          {clamped.toFixed(1)}/<span className={styles.valueTotal}>5</span>
        </span>
      ) : null}
    </span>
  );
}
