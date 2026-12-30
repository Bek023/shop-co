import { DiscountBadge } from '../../components/ui/DiscountBadge/DiscountBadge';
import styles from './UiPage.module.css';

export function UiPage() {
  return (
    <main className={styles.page}>
      <h1>UI components</h1>

      <section className={styles.section}>
        <h2>DiscountBadge</h2>
        <div className={styles.row}>
          <DiscountBadge percent={19} />
        </div>
      </section>
    </main>
  );
}
