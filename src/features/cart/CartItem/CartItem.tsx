import { Link } from 'react-router';
import trashIcon from '../../../assets/icons/trash.svg';
import { QuantityStepper } from '../../../components/ui/QuantityStepper/QuantityStepper';
import { colorOptions } from '../../../data/colors';
import type { Product } from '../../../types/product';
import { formatPrice } from '../../../utils/price';
import styles from './CartItem.module.css';

interface CartItemProps {
  product: Product;
  color: string;
  size: string;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export function CartItem({
  product,
  color,
  size,
  quantity,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const colorName = colorOptions.find((option) => option.slug === color)?.name ?? color;

  return (
    <div className={styles.item}>
      <img src={product.images[0]} alt="" className={styles.image} />
      <div className={styles.body}>
        <div className={styles.info}>
          <Link to={`/product/${product.id}`} className={styles.name}>
            {product.name}
          </Link>
          <p className={styles.option}>
            <span className={styles.optionName}>Size:</span> {size}
          </p>
          <p className={styles.option}>
            <span className={styles.optionName}>Color:</span> {colorName}
          </p>
          <p className={styles.price}>{formatPrice(product.price)}</p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            aria-label={`Remove ${product.name}`}
            className={styles.remove}
            onClick={onRemove}
          >
            <img src={trashIcon} alt="" width={24} height={24} />
          </button>
          <QuantityStepper size="sm" value={quantity} onChange={onQuantityChange} />
        </div>
      </div>
    </div>
  );
}
