import { useId, useState } from 'react';
import { Button } from '../../../components/ui/Button/Button';
import { ColorSwatch } from '../../../components/ui/ColorSwatch/ColorSwatch';
import { DiscountBadge } from '../../../components/ui/DiscountBadge/DiscountBadge';
import { QuantityStepper } from '../../../components/ui/QuantityStepper/QuantityStepper';
import { Rating } from '../../../components/ui/Rating/Rating';
import { SizeChip } from '../../../components/ui/SizeChip/SizeChip';
import { colorOptions, type ColorOption } from '../../../data/colors';
import { useCart } from '../../../store/cart/useCart';
import { useToast } from '../../../store/toast/useToast';
import type { Product } from '../../../types/product';
import { formatPrice, getDiscountPercent } from '../../../utils/price';
import styles from './ProductInfo.module.css';

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { add } = useCart();
  const { showToast } = useToast();
  const colorsId = useId();
  const sizesId = useId();
  const [color, setColor] = useState(product.colors[0] ?? '');
  const [size, setSize] = useState(product.sizes[0] ?? '');
  const [quantity, setQuantity] = useState(1);

  const discount = getDiscountPercent(product.price, product.oldPrice);
  const colorChoices = product.colors
    .map((slug) => colorOptions.find((option) => option.slug === slug))
    .filter((option): option is ColorOption => option !== undefined);

  const handleAdd = () => {
    add({ productId: product.id, color, size, quantity });
    showToast('Added to cart');
  };

  return (
    <div className={styles.info}>
      <h1>{product.name}</h1>
      <div className={styles.rating}>
        <Rating value={product.rating} />
      </div>
      <div className={styles.prices}>
        <span className={styles.price}>{formatPrice(product.price)}</span>
        {discount > 0 && product.oldPrice !== undefined ? (
          <>
            <del className={styles.oldPrice}>{formatPrice(product.oldPrice)}</del>
            <DiscountBadge percent={discount} />
          </>
        ) : null}
      </div>
      <p>{product.description}</p>
      <div className={styles.option}>
        <p className={styles.label} id={colorsId}>
          Select Colors
        </p>
        <div role="group" aria-labelledby={colorsId} className={styles.colors}>
          {colorChoices.map((option) => (
            <ColorSwatch
              key={option.slug}
              color={option.hex}
              label={option.name}
              selected={option.slug === color}
              onSelect={() => setColor(option.slug)}
              light={option.light}
            />
          ))}
        </div>
      </div>
      <div className={styles.option}>
        <p className={styles.label} id={sizesId}>
          Choose Size
        </p>
        <div role="group" aria-labelledby={sizesId} className={styles.sizes}>
          {product.sizes.map((item) => (
            <SizeChip
              key={item}
              label={item}
              selected={item === size}
              onSelect={() => setSize(item)}
            />
          ))}
        </div>
      </div>
      <div className={styles.actions}>
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <Button className={styles.add} onClick={handleAdd}>
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
