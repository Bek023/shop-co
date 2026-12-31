import styles from './PlaceholderPage.module.css';

interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className={styles.container}>
      <h1>{title}</h1>
    </div>
  );
}
