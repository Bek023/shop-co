import styles from './DiscountBadge.module.css';

interface DiscountBadgeProps {
  percent: number;
}

export function DiscountBadge({ percent }: DiscountBadgeProps) {
  if (percent <= 0) return null;

  return <span className={styles.badge}>-{percent}%</span>;
}
