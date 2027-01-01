import { useId, useState } from 'react';
import { useParams } from 'react-router';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs';
import { Accordion } from '../../components/ui/Accordion/Accordion';
import { Button } from '../../components/ui/Button/Button';
import { Tabs } from '../../components/ui/Tabs/Tabs';
import { ProductGrid } from '../../features/catalog/ProductGrid/ProductGrid';
import { ProductGallery } from '../../features/product/ProductGallery/ProductGallery';
import { ProductInfo } from '../../features/product/ProductInfo/ProductInfo';
import { ReviewsSection } from '../../features/reviews/ReviewsSection/ReviewsSection';
import { useAsync } from '../../hooks/useAsync';
import { usePageTitle } from '../../hooks/usePageTitle';
import {
  getRelatedProducts,
  getProduct,
  getReviews,
} from '../../services/productService';
import type { DressStyle } from '../../types/product';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import { faqs } from './faqs';
import styles from './ProductPage.module.css';

const styleNames: Record<DressStyle, string> = {
  casual: 'Casual',
  formal: 'Formal',
  party: 'Party',
  gym: 'Gym',
};

interface ProductContentProps {
  id: string;
}

export function ProductPage() {
  const { id = '' } = useParams();
  return <ProductContent key={id} id={id} />;
}

function ProductContent({ id }: ProductContentProps) {
  const [attempt, setAttempt] = useState(0);
  const relatedId = useId();

  const product = useAsync(() => getProduct(id), `product-${id}-${attempt}`);
  const reviews = useAsync(() => getReviews(id), `reviews-${id}-${attempt}`);
  const related = useAsync(() => getRelatedProducts(id, 4), `related-${id}-${attempt}`);

  usePageTitle(product.data?.name ?? null);

  if (product.error !== null) {
    return (
      <div className={styles.page}>
        <div role="alert" className={styles.alert}>
          <p>Something went wrong. Please try again.</p>
          <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (product.loading) {
    return (
      <div className={styles.page}>
        <div role="status" className={styles.loading}>
          <span className={styles.srOnly}>Loading product</span>
          <span className={styles.block} aria-hidden="true" />
          <span className={styles.block} aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (product.data === null) {
    return <NotFoundPage />;
  }

  const { name, images, description, sizes, style } = product.data;

  return (
    <div className={styles.page}>
      <div className={styles.crumbs}>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/category/all' },
            { label: styleNames[style], to: `/category/${style}` },
            { label: name },
          ]}
        />
      </div>
      <div className={styles.top}>
        <ProductGallery images={images} name={name} />
        <ProductInfo product={product.data} />
      </div>
      <div className={styles.tabs}>
        <Tabs
          label="Product information"
          defaultTabId="reviews"
          items={[
            {
              id: 'details',
              label: 'Product Details',
              content: (
                <div className={styles.details}>
                  <p>{description}</p>
                  <p>Sizes: {sizes.join(', ')}</p>
                  <p>
                    Material: soft, durable fabric. Machine wash cold, do not bleach, iron
                    on low heat.
                  </p>
                </div>
              ),
            },
            {
              id: 'reviews',
              label: 'Rating & Reviews',
              content: reviews.loading ? (
                <p className={styles.note}>Loading reviews</p>
              ) : reviews.error !== null ? (
                <p className={styles.note}>Reviews could not be loaded.</p>
              ) : (
                <ReviewsSection reviews={reviews.data ?? []} />
              ),
            },
            {
              id: 'faqs',
              label: 'FAQs',
              content: (
                <div className={styles.faqs}>
                  {faqs.map((faq) => (
                    <div key={faq.question} className={styles.faq}>
                      <Accordion title={faq.question} defaultOpen={false}>
                        <p>{faq.answer}</p>
                      </Accordion>
                    </div>
                  ))}
                </div>
              ),
            },
          ]}
        />
      </div>
      {related.error === null ? (
        <section aria-labelledby={relatedId} className={styles.related}>
          <h2 id={relatedId}>YOU MIGHT ALSO LIKE</h2>
          <ProductGrid
            products={related.data ?? []}
            loading={related.loading}
            columns={4}
            scrollOnMobile
          />
        </section>
      ) : null}
    </div>
  );
}
