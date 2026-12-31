import { ProductCard } from '../ProductCard/ProductCard';
import { ProductCardSkeleton } from '../ProductCardSkeleton/ProductCardSkeleton';
import type { Product } from '../../../types/product';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  scrollOnMobile?: boolean;
  loading?: boolean;
  skeletonCount?: number;
}

export function ProductGrid({
  products,
  columns = 4,
  scrollOnMobile = false,
  loading = false,
  skeletonCount,
}: ProductGridProps) {
  const classes = [
    styles.grid,
    columns === 3 ? styles.columns3 : styles.columns4,
    scrollOnMobile ? styles.scroll : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <ul className={classes} aria-busy={loading}>
      {loading
        ? Array.from({ length: skeletonCount ?? columns }, (_, index) => (
            <li key={index}>
              <ProductCardSkeleton />
            </li>
          ))
        : products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
    </ul>
  );
}
