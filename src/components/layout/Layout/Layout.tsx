import { Suspense } from 'react';
import { Outlet } from 'react-router';
import styles from './Layout.module.css';

export function Layout() {
  return (
    <>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>
      <main id="main" tabIndex={-1} className={styles.main}>
        <Suspense fallback={<p role="status">Loading...</p>}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
