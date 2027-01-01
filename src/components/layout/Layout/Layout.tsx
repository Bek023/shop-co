import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { Footer } from '../Footer/Footer';
import { Header } from '../Header/Header';
import { TopBanner } from '../TopBanner/TopBanner';
import styles from './Layout.module.css';

export function Layout() {
  return (
    <>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>
      <TopBanner />
      <Header />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Suspense
          fallback={
            <p role="status" className={styles.loading}>
              Loading...
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
