import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs';
import { Button } from '../../components/ui/Button/Button';
import { EmptyState } from '../../components/ui/EmptyState/EmptyState';
import { CatalogView } from '../../features/catalog/CatalogView/CatalogView';
import { parseCatalogQuery, toSearchParams } from '../../features/catalog/catalogQuery';
import { useAsync } from '../../hooks/useAsync';
import { usePageTitle } from '../../hooks/usePageTitle';
import { getProducts } from '../../services/productService';
import styles from './SearchPage.module.css';

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [attempt, setAttempt] = useState(0);

  const catalog = useAsync(() => getProducts(), `products-${attempt}`);

  const query = parseCatalogQuery(params);
  const text = query.search.trim();
  const tooShort = text.length < 2;

  const title = tooShort ? 'Search' : `Results for "${text}"`;

  usePageTitle(title);

  return (
    <div className={styles.page}>
      <div className={styles.crumbs}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Search' }]} />
      </div>
      {tooShort ? (
        <>
          <h1 className={styles.title}>Search</h1>
          <p className={styles.note}>Type at least 2 characters to search.</p>
        </>
      ) : catalog.error !== null ? (
        <div role="alert" className={styles.alert}>
          <p>Something went wrong. Please try again.</p>
          <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}>
            Try again
          </Button>
        </div>
      ) : (
        <CatalogView
          title={title}
          products={catalog.data ?? []}
          loading={catalog.loading}
          query={query}
          onQueryChange={(next) => setParams(toSearchParams(next))}
          emptyState={
            <EmptyState
              title="Nothing found"
              message="Check the spelling or try another word."
              action={
                <Link to="/category/all" className={styles.link}>
                  Browse all products
                </Link>
              }
            />
          }
        />
      )}
    </div>
  );
}
