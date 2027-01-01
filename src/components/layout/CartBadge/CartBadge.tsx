import styles from './CartBadge.module.css';

interface CartBadgeProps {
  count: number;
}

export function CartBadge({ count }: CartBadgeProps) {
  if (count <= 0) return null;

  return (
    <span aria-hidden="true" className={styles.badge}>
      {count > 99 ? '99+' : count}
    </span>
  );
}
