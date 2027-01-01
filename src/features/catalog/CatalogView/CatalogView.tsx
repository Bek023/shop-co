import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Drawer } from '../../../components/ui/Drawer/Drawer';
import { Pagination } from '../../../components/ui/Pagination/Pagination';
import { Select } from '../../../components/ui/Select/Select';
import type { SelectOption } from '../../../components/ui/Select/Select';
import type { Product } from '../../../types/product';
import filterIcon from '../../../assets/icons/filter.svg';
import { FilterPanel } from '../FilterPanel/FilterPanel';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import { filterProducts, paginate, sortProducts } from '../catalogQuery';
import type { CatalogQuery, SortOption } from '../catalogQuery';
import styles from './CatalogView.module.css';

const sortEntries: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Rating' },
];

const sortOptions: SelectOption[] = sortEntries;

interface CatalogViewProps {
  title: string;
  products: Product[];
  loading: boolean;
  query: CatalogQuery;
  onQueryChange: (query: CatalogQuery) => void;
  emptyState: ReactNode;
}

export function CatalogView({
  title,
  products,
  loading,
  query,
  onQueryChange,
  emptyState,
}: CatalogViewProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const result = paginate(
    sortProducts(filterProducts(products, query), query.sort),
    query.page,
  );

  const changeSort = (value: string) => {
    const entry = sortEntries.find((option) => option.value === value);
    if (entry === undefined) return;
    onQueryChange({ ...query, sort: entry.value, page: 1 });
  };

  const changePage = (page: number) => {
    onQueryChange({ ...query, page });
    topRef.current?.scrollIntoView();
  };

  const status = loading
    ? 'Loading products'
    : result.total === 0
      ? 'Showing 0 Products'
      : `Showing ${result.from}-${result.to} of ${result.total} Products`;

  return (
    <div className={styles.view}>
      <aside className={styles.sidebar} aria-label="Product filters">
        <FilterPanel query={query} onApply={onQueryChange} />
      </aside>
      <div className={styles.main} ref={topRef}>
        <header className={styles.header}>
          <h1>{title}</h1>
          <p className={styles.status} role="status">
            {status}
          </p>
          <div className={styles.sort}>
            <span aria-hidden="true">Sort by:</span>
            <Select
              variant="text"
              label="Sort by"
              options={sortOptions}
              value={query.sort}
              onChange={changeSort}
            />
          </div>
          <button
            type="button"
            aria-label="Open filters"
            className={styles.filterButton}
            onClick={() => setFiltersOpen(true)}
          >
            <img src={filterIcon} alt="" />
          </button>
        </header>
        {loading ? (
          <ProductGrid products={[]} columns={3} loading skeletonCount={9} />
        ) : result.total === 0 ? (
          emptyState
        ) : (
          <>
            <h2 className={styles.srOnly}>Products</h2>
            <ProductGrid products={result.items} columns={3} />
          </>
        )}
        {!loading && result.totalPages > 1 ? (
          <div className={styles.pagination}>
            <Pagination
              page={result.page}
              totalPages={result.totalPages}
              onChange={changePage}
            />
          </div>
        ) : null}
      </div>
      <Drawer
        open={filtersOpen}
        side="bottom"
        title="Filters"
        onClose={() => setFiltersOpen(false)}
      >
        <FilterPanel
          showHeader={false}
          query={query}
          onApply={(next) => {
            setFiltersOpen(false);
            onQueryChange(next);
          }}
        />
      </Drawer>
    </div>
  );
}
