import type { Product } from '../../types/product';
import {
  filterProducts,
  paginate,
  parseCatalogQuery,
  sortProducts,
  toSearchParams,
} from './catalogQuery';

const base: Product = {
  id: 'a',
  name: 'Striped Shirt',
  description: '',
  price: 100,
  rating: 4,
  reviewCount: 5,
  images: [],
  colors: ['red', 'blue'],
  sizes: ['Small'],
  type: 'shirts',
  style: 'casual',
  isNew: true,
  isTopSelling: false,
};
const items: Product[] = [
  base,
  {
    ...base,
    id: 'b',
    name: 'Blue Jeans',
    price: 200,
    oldPrice: 250,
    rating: 5,
    colors: ['blue'],
    sizes: ['Large'],
    type: 'jeans',
    style: 'formal',
    isNew: false,
  },
  {
    ...base,
    id: 'c',
    name: 'Gym Shorts',
    price: 50,
    rating: 3,
    reviewCount: 9,
    colors: ['black'],
    type: 'shorts',
    style: 'gym',
  },
];
const query = (text = '') => parseCatalogQuery(new URLSearchParams(text));
const ids = (text: string) => filterProducts(items, query(text)).map(({ id }) => id);

test('parses defaults and ignores wrong values', () => {
  const defaults = query();
  expect(defaults).toMatchObject({
    colors: [],
    sizes: [],
    styles: [],
    sale: false,
    isNew: false,
    search: '',
    sort: 'popular',
    page: 1,
  });
  expect(defaults.type).toBeUndefined();
  expect(defaults.minPrice).toBeUndefined();
  expect(query('page=abc').page).toBe(1);
  expect(query('page=-2').page).toBe(1);
  expect(query('page=1.5').page).toBe(1);
  expect(query('min=abc&max=').minPrice).toBeUndefined();
  expect(query('min=abc&max=').maxPrice).toBeUndefined();
  expect(query('type=hats').type).toBeUndefined();
  expect(query('sort=random').sort).toBe('popular');
  expect(query('styles=gym,unknown').styles).toEqual(['gym']);
  expect(query('min=0').minPrice).toBe(0);
});

test('writes only non default values and reads them back', () => {
  expect(toSearchParams(query()).toString()).toBe('');
  const text =
    'type=shirts&min=50&max=200&colors=red,blue&sizes=Small,X-Large&styles=gym&sale=1&new=1&q=shirt&sort=price-asc&page=2';
  const parsed = query(text);
  expect(parsed).toMatchObject({
    type: 'shirts',
    minPrice: 50,
    maxPrice: 200,
    colors: ['red', 'blue'],
    sizes: ['Small', 'X-Large'],
    styles: ['gym'],
    sale: true,
    isNew: true,
    search: 'shirt',
    sort: 'price-asc',
    page: 2,
  });
  const written = toSearchParams(parsed);
  expect(written.get('colors')).toBe('red,blue');
  expect(parseCatalogQuery(written)).toEqual(parsed);
});

test('uses or inside a group and and between groups', () => {
  expect(ids('')).toEqual(['a', 'b', 'c']);
  expect(ids('colors=red,black')).toEqual(['a', 'c']);
  expect(ids('colors=blue&sizes=Large')).toEqual(['b']);
  expect(ids('styles=casual,gym&max=60')).toEqual(['c']);
  expect(ids('min=100&max=200')).toEqual(['a', 'b']);
  expect(ids('type=jeans')).toEqual(['b']);
  expect(ids('sale=1')).toEqual(['b']);
  expect(ids('new=1')).toEqual(['a', 'c']);
  expect(
    filterProducts(items, { ...query(), style: 'formal' }).map(({ id }) => id),
  ).toEqual(['b']);
});

test('searches by name', () => {
  expect(ids('q=SHIRT')).toEqual(['a']);
  expect(ids('q=s')).toEqual([]);
  expect(ids('q=%20%20')).toEqual(['a', 'b', 'c']);
});

test('sorts a copy', () => {
  const order = (sort: Parameters<typeof sortProducts>[1]) =>
    sortProducts(items, sort).map(({ id }) => id);
  expect(order('popular')).toEqual(['c', 'b', 'a']);
  expect(order('price-asc')).toEqual(['c', 'a', 'b']);
  expect(order('price-desc')).toEqual(['b', 'a', 'c']);
  expect(order('rating')).toEqual(['b', 'a', 'c']);
  expect(items.map(({ id }) => id)).toEqual(['a', 'b', 'c']);
});

test('paginates and clamps the page', () => {
  const numbers = Array.from({ length: 20 }, (_, index) => index + 1);
  expect(paginate(numbers, 1)).toEqual({
    items: numbers.slice(0, 9),
    page: 1,
    totalPages: 3,
    from: 1,
    to: 9,
    total: 20,
  });
  expect(paginate(numbers, 99)).toMatchObject({
    page: 3,
    from: 19,
    to: 20,
    items: [19, 20],
  });
  expect(paginate(numbers, 0, 5)).toMatchObject({ page: 1, totalPages: 4 });
  expect(paginate([], 1)).toEqual({
    items: [],
    page: 1,
    totalPages: 1,
    from: 0,
    to: 0,
    total: 0,
  });
});
