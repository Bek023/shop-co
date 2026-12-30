import { Button } from '../../components/ui/Button/Button';
import { DiscountBadge } from '../../components/ui/DiscountBadge/DiscountBadge';
import { Rating } from '../../components/ui/Rating/Rating';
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

      <section className={styles.section}>
        <h2>Button</h2>
        <div className={styles.row}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <div className={styles.row}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
        <div className={styles.row}>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Rating</h2>
        <div className={styles.row}>
          <Rating value={5} />
          <Rating value={4.5} />
          <Rating value={3} />
          <Rating value={4.5} showValue={false} />
        </div>
      </section>
    </main>
  );
}
