import type { DressStyle, Product, ProductType } from '../../types/product';

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating';

export interface CatalogQuery {
  style?: DressStyle;
  type?: ProductType;
  minPrice?: number;
  maxPrice?: number;
  colors: string[];
  sizes: string[];
  styles: DressStyle[];
  sale: boolean;
  isNew: boolean;
  search: string;
  sort: SortOption;
  page: number;
}

const productTypes: ProductType[] = ['t-shirts', 'shorts', 'shirts', 'hoodie', 'jeans'];

const dressStyles: DressStyle[] = ['casual', 'formal', 'party', 'gym'];

const sortOptions: SortOption[] = ['popular', 'price-asc', 'price-desc', 'rating'];

const isProductType = (value: string): value is ProductType =>
  productTypes.some((type) => type === value);

const isDressStyle = (value: string): value is DressStyle =>
  dressStyles.some((style) => style === value);

const isSortOption = (value: string | null): value is SortOption =>
  sortOptions.some((option) => option === value);

function splitList(raw: string | null): string[] {
  return (raw ?? '')
    .split(',')
    .map((piece) => piece.trim())
    .filter((piece) => piece !== '');
}

function parsePrice(raw: string | null): number | undefined {
  if (raw === null || raw === '') return undefined;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) return undefined;
  return value;
}

function parsePage(raw: string | null): number {
  const value = Number(raw ?? '');
  return Number.isInteger(value) && value >= 1 ? value : 1;
}

export function parseCatalogQuery(params: URLSearchParams): CatalogQuery {
  const type = params.get('type');
  const minPrice = parsePrice(params.get('min'));
  const maxPrice = parsePrice(params.get('max'));
  const sort = params.get('sort');
  return {
    ...(type !== null && isProductType(type) ? { type } : {}),
    ...(minPrice !== undefined ? { minPrice } : {}),
    ...(maxPrice !== undefined ? { maxPrice } : {}),
    colors: splitList(params.get('colors')),
    sizes: splitList(params.get('sizes')),
    styles: splitList(params.get('styles')).filter(isDressStyle),
    sale: params.get('sale') === '1',
    isNew: params.get('new') === '1',
    search: params.get('q') ?? '',
    sort: isSortOption(sort) ? sort : 'popular',
    page: parsePage(params.get('page')),
  };
}

export function toSearchParams(query: CatalogQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.type !== undefined) params.set('type', query.type);
  if (query.minPrice !== undefined) params.set('min', String(query.minPrice));
  if (query.maxPrice !== undefined) params.set('max', String(query.maxPrice));
  if (query.colors.length > 0) params.set('colors', query.colors.join(','));
  if (query.sizes.length > 0) params.set('sizes', query.sizes.join(','));
  if (query.styles.length > 0) params.set('styles', query.styles.join(','));
  if (query.sale) params.set('sale', '1');
  if (query.isNew) params.set('new', '1');
  if (query.search !== '') params.set('q', query.search);
  if (query.sort !== 'popular') params.set('sort', query.sort);
  if (query.page !== 1) params.set('page', String(query.page));
  return params;
}

export function filterProducts(products: Product[], query: CatalogQuery): Product[] {
  const search = query.search.trim();
  if (search !== '' && search.length < 2) return [];
  return products.filter((product) => {
    if (query.style !== undefined && product.style !== query.style) return false;
    if (query.type !== undefined && product.type !== query.type) return false;
    if (query.minPrice !== undefined && product.price < query.minPrice) return false;
    if (query.maxPrice !== undefined && product.price > query.maxPrice) return false;
    if (
      query.sale &&
      (product.oldPrice === undefined || product.oldPrice <= product.price)
    ) {
      return false;
    }
    if (query.isNew && !product.isNew) return false;
    if (
      query.colors.length > 0 &&
      !query.colors.some((color) => product.colors.includes(color))
    ) {
      return false;
    }
    if (
      query.sizes.length > 0 &&
      !query.sizes.some((size) => product.sizes.includes(size))
    ) {
      return false;
    }
    if (
      query.styles.length > 0 &&
      !query.styles.some((style) => product.style === style)
    ) {
      return false;
    }
    if (search !== '' && !product.name.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });
}

export function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];
  sorted.sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    return b.reviewCount - a.reviewCount || b.rating - a.rating;
  });
  return sorted;
}

export interface PaginationResult<T> {
  items: T[];
  page: number;
  totalPages: number;
  from: number;
  to: number;
  total: number;
}

export function paginate<T>(items: T[], page: number, perPage = 9): PaginationResult<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const from = total === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const to = Math.min(currentPage * perPage, total);
  return {
    items: items.slice((currentPage - 1) * perPage, currentPage * perPage),
    page: currentPage,
    totalPages,
    from,
    to,
    total,
  };
}
