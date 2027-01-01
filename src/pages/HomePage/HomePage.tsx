import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Button } from '../../components/ui/Button/Button';
import { BrandsStrip } from '../../features/home/BrandsStrip/BrandsStrip';
import { DressStyleGrid } from '../../features/home/DressStyleGrid/DressStyleGrid';
import { Hero } from '../../features/home/Hero/Hero';
import { ProductSection } from '../../features/home/ProductSection/ProductSection';
import { ReviewCarousel } from '../../features/home/ReviewCarousel/ReviewCarousel';
import { useAsync } from '../../hooks/useAsync';
import { usePageTitle } from '../../hooks/usePageTitle';
import {
  getFeaturedReviews,
  getNewArrivals,
  getTopSelling,
} from '../../services/productService';
import type { Review } from '../../types/review';
import styles from './HomePage.module.css';

const NO_REVIEWS: Review[] = [];

export function HomePage() {
  usePageTitle('');
  const { hash } = useLocation();
  const [attempt, setAttempt] = useState(0);

  const arrivals = useAsync(() => getNewArrivals(4), `arrivals-${attempt}`);
  const top = useAsync(() => getTopSelling(4), `top-${attempt}`);
  const reviews = useAsync(() => getFeaturedReviews(9), `reviews-${attempt}`);

  const failed = arrivals.error !== null || top.error !== null || reviews.error !== null;

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <Hero />
      <BrandsStrip />
      <div className={styles.content}>
        {failed ? (
          <div role="alert" className={styles.alert}>
            <p>Something went wrong. Please try again.</p>
            <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
              Try again
            </Button>
          </div>
        ) : (
          <>
            <ProductSection
              title="NEW ARRIVALS"
              products={arrivals.data ?? []}
              loading={arrivals.loading}
              viewAllTo="/category/all?new=1"
            />
            <hr />
            <ProductSection
              title="TOP SELLING"
              products={top.data ?? []}
              loading={top.loading}
              viewAllTo="/category/all"
            />
          </>
        )}
      </div>
      <div className={styles.styles}>
        <DressStyleGrid />
      </div>
      {!failed ? (
        <div className={styles.reviews}>
          <ReviewCarousel reviews={reviews.data ?? NO_REVIEWS} />
        </div>
      ) : null}
    </>
  );
}
