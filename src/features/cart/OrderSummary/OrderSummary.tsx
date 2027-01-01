import { useId, type ReactNode } from 'react';
import { formatPrice } from '../../../utils/price';
import type { OrderTotals } from '../orderTotals';
import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
  totals: OrderTotals;
  discountPercent: number;
  children?: ReactNode;
}

export function OrderSummary({ totals, discountPercent, children }: OrderSummaryProps) {
  const headingId = useId();

  return (
    <section className={styles.summary} aria-labelledby={headingId}>
      <h2 id={headingId}>Order Summary</h2>
      <dl>
        <div className={styles.row}>
          <dt>Subtotal</dt>
          <dd>{formatPrice(totals.subtotal)}</dd>
        </div>
        {totals.discount > 0 ? (
          <div className={styles.row}>
            <dt>Discount (-{discountPercent}%)</dt>
            <dd className={styles.discount}>-{formatPrice(totals.discount)}</dd>
          </div>
        ) : null}
        <div className={styles.row}>
          <dt>Delivery Fee</dt>
          <dd>{formatPrice(totals.deliveryFee)}</dd>
        </div>
        <div className={`${styles.row} ${styles.total}`}>
          <dt>Total</dt>
          <dd>{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      {children}
    </section>
  );
}
