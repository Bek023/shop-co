import styles from './ProductCardSkeleton.module.css';

export function ProductCardSkeleton() {
  return (
    <div className={styles.skeleton} aria-hidden="true">
      <span className={styles.imageBlock} />
      <span className={`${styles.bar} ${styles.name}`} />
      <span className={`${styles.bar} ${styles.rating}`} />
      <span className={`${styles.bar} ${styles.price}`} />
    </div>
  );
}
