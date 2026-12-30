import { Link } from 'react-router';
import { DiscountBadge } from '../../../components/ui/DiscountBadge/DiscountBadge';
import { Rating } from '../../../components/ui/Rating/Rating';
import type { Product } from '../../../types/product';
import { formatPrice, getDiscountPercent } from '../../../utils/price';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const image = product.images[0];

  return (
    <Link className={styles.card} to={`/product/${product.id}`}>
      <span className={styles.imageBox}>
        {image ? (
          <img
            className={styles.image}
            src={image}
            alt={product.name}
            loading="lazy"
            width={295}
            height={298}
          />
        ) : null}
      </span>
      <h3 className={styles.name}>{product.name}</h3>
      <Rating value={product.rating} />
      <span className={styles.priceRow}>
        <span className={styles.price}>{formatPrice(product.price)}</span>
        {discount > 0 && product.oldPrice !== undefined ? (
          <>
            <del className={styles.oldPrice}>{formatPrice(product.oldPrice)}</del>
            <DiscountBadge percent={discount} />
          </>
        ) : null}
      </span>
    </Link>
  );
}
