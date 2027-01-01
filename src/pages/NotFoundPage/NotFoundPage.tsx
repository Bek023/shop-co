import { Link } from 'react-router';
import { EmptyState } from '../../components/ui/EmptyState/EmptyState';
import { usePageTitle } from '../../hooks/usePageTitle';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <div className={styles.container}>
      <EmptyState
        title="Page not found"
        headingLevel={1}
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
