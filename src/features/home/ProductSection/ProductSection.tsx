import { useId } from 'react';
import { Link } from 'react-router';
import { ProductGrid } from '../../catalog/ProductGrid/ProductGrid';
import type { Product } from '../../../types/product';
import styles from './ProductSection.module.css';

interface ProductSectionProps {
  title: string;
  products: Product[];
  loading: boolean;
  viewAllTo: string;
}

export function ProductSection({
  title,
  products,
  loading,
  viewAllTo,
}: ProductSectionProps) {
  const headingId = useId();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {title}
      </h2>
      <ProductGrid products={products} loading={loading} columns={4} scrollOnMobile />
      <Link to={viewAllTo} className={styles.viewAll} aria-label={`View all: ${title}`}>
        View All
      </Link>
    </section>
  );
}
