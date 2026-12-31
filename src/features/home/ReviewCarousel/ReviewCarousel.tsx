import { useCallback, useEffect, useId, useRef, useState } from 'react';
import arrowLeftIcon from '../../../assets/icons/arrow-left.svg';
import arrowRightIcon from '../../../assets/icons/arrow-right.svg';
import type { Review } from '../../../types/review';
import { ReviewCard } from '../../reviews/ReviewCard/ReviewCard';
import styles from './ReviewCarousel.module.css';

interface ReviewCarouselProps {
  reviews: Review[];
}

interface CarouselState {
  first: number;
  visible: number;
  atStart: boolean;
  atEnd: boolean;
}

export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const headingId = useId();
  const listRef = useRef<HTMLUListElement | null>(null);
  const [state, setState] = useState<CarouselState>({
    first: 0,
    visible: 3,
    atStart: true,
    atEnd: false,
  });

  const update = useCallback(() => {
    const list = listRef.current;
    if (!list) {
      return;
    }

    const item = list.firstElementChild;
    if (!item) {
      return;
    }

    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const step = item.getBoundingClientRect().width + gap;
    if (step === 0) {
      return;
    }

    const computed = getComputedStyle(list);
    const paddingLeft = parseFloat(computed.paddingLeft) || 0;
    const paddingRight = parseFloat(computed.paddingRight) || 0;
    const inner = list.clientWidth - paddingLeft - paddingRight;
    const visible = Math.max(1, Math.floor((inner + gap + 1) / step));
    const first = Math.round(list.scrollLeft / step);
    const atStart = list.scrollLeft <= 1;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;

    setState((prev) =>
      prev.first === first &&
      prev.visible === visible &&
      prev.atStart === atStart &&
      prev.atEnd === atEnd
        ? prev
        : { first, visible, atStart, atEnd },
    );
  }, []);

  useEffect(() => {
    window.addEventListener('resize', update);
    const frame = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, [reviews, update]);

  const scrollByStep = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) {
      return;
    }

    const item = list.firstElementChild;
    if (!item) {
      return;
    }

    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const step = item.getBoundingClientRect().width + gap;
    list.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <h2 className={styles.heading} id={headingId}>
          OUR HAPPY CUSTOMERS
        </h2>
        <div className={styles.controls}>
          <button
            className={styles.control}
            type="button"
            aria-label="Previous reviews"
            disabled={state.atStart}
            onClick={() => scrollByStep(-1)}
          >
            <img src={arrowLeftIcon} alt="" width={24} height={24} />
          </button>
          <button
            className={styles.control}
            type="button"
            aria-label="Next reviews"
            disabled={state.atEnd}
            onClick={() => scrollByStep(1)}
          >
            <img src={arrowRightIcon} alt="" width={24} height={24} />
          </button>
        </div>
      </div>
      <ul
        className={styles.list}
        ref={listRef}
        tabIndex={0}
        aria-label="Customer reviews"
        onScroll={update}
      >
        {reviews.map((review, index) => (
          <li
            key={review.id}
            className={
              index >= state.first && index <= state.first + state.visible - 1
                ? styles.item
                : `${styles.item} ${styles.dimmed}`
            }
          >
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </section>
  );
}
