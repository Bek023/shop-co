import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs/Breadcrumbs';
import { Button } from '../../components/ui/Button/Button';
import { EmptyState } from '../../components/ui/EmptyState/EmptyState';
import { CatalogView } from '../../features/catalog/CatalogView/CatalogView';
import { parseCatalogQuery, toSearchParams } from '../../features/catalog/catalogQuery';
import type { CatalogQuery } from '../../features/catalog/catalogQuery';
import { useAsync } from '../../hooks/useAsync';
import { usePageTitle } from '../../hooks/usePageTitle';
import { getProducts } from '../../services/productService';
import type { DressStyle } from '../../types/product';
import styles from './CategoryPage.module.css';

const styleNames: Record<DressStyle, string> = {
  casual: 'Casual',
  formal: 'Formal',
  party: 'Party',
  gym: 'Gym',
};

const styleSlugs: DressStyle[] = ['casual', 'formal', 'party', 'gym'];

export function CategoryPage() {
  const [params, setParams] = useSearchParams();
  const [attempt, setAttempt] = useState(0);
  const { style: slug } = useParams();

  const catalog = useAsync(() => getProducts(), `products-${attempt}`);

  const style = styleSlugs.find((item) => item === slug);
  const query: CatalogQuery = {
    ...parseCatalogQuery(params),
    ...(style !== undefined ? { style } : {}),
  };

  const title =
    style !== undefined
      ? styleNames[style]
      : query.sale
        ? 'On Sale'
        : query.isNew
          ? 'New Arrivals'
          : 'All Products';

  usePageTitle(title);

  const onQueryChange = (next: CatalogQuery) => setParams(toSearchParams(next));

  const clearFilters = () =>
    onQueryChange({
      ...query,
      type: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      colors: [],
      sizes: [],
      styles: [],
      page: 1,
    });

  return (
    <div className={styles.page}>
      <div className={styles.crumbs}>
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
      </div>
      {catalog.error !== null ? (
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
          onQueryChange={onQueryChange}
          emptyState={
            <EmptyState
              title="No products found"
              message="Try changing or clearing the filters."
              action={<Button onClick={clearFilters}>Clear filters</Button>}
            />
          }
        />
      )}
    </div>
  );
}
