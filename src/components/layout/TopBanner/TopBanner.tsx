import { useState } from 'react';
import { Link } from 'react-router';
import { useSession } from '../../../store/session/useSession';
import styles from './TopBanner.module.css';

const BANNER_KEY = 'shopco.banner';

function wasClosed(): boolean {
  try {
    return sessionStorage.getItem(BANNER_KEY) === 'closed';
  } catch {
    return false;
  }
}

export function TopBanner() {
  const { user } = useSession();
  const [closed, setClosed] = useState(wasClosed);

  if (closed || user !== null) {
    return null;
  }

  const close = (): void => {
    setClosed(true);
    try {
      sessionStorage.setItem(BANNER_KEY, 'closed');
    } catch {
      return;
    }
  };

  return (
    <aside aria-label="Promotion" className={styles.banner}>
      <div className={styles.container}>
        <p className={styles.text}>
          Sign up and get 20% off to your first order.{' '}
          <Link to="/sign-up" className={styles.link}>
            Sign Up Now
          </Link>
        </p>
        <button
          type="button"
          className={styles.close}
          aria-label="Close banner"
          onClick={close}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </aside>
  );
}
