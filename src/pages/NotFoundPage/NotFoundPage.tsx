import { Link } from 'react-router';
import { EmptyState } from '../../components/ui/EmptyState/EmptyState';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <div className={styles.container}>
      <EmptyState
        title="Page not found"
        message="The page you are looking for does not exist."
        action={
          <Link to="/" className={styles.link}>
            Go to homepage
          </Link>
        }
      />
    </div>
  );
}
