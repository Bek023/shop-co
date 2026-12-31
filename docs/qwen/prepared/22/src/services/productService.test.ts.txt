import { products } from '../data/products';
import {
  getFeaturedReviews,
  getNewArrivals,
  getProduct,
  getProducts,
  getRelatedProducts,
  getReviews,
  getTopSelling,
} from './productService';

test('returns products', async () => {
  expect(await getProducts()).toHaveLength(products.length);
  expect(await getProduct('checkered-shirt')).toMatchObject({ name: 'Checkered Shirt' });
  expect(await getProduct('missing')).toBeNull();
});

test('returns limited lists', async () => {
  const [arrivals, top] = await Promise.all([getNewArrivals(4), getTopSelling(4)]);
  expect(arrivals).toHaveLength(4);
  expect(arrivals.every(({ isNew }) => isNew)).toBe(true);
  expect(top).toHaveLength(4);
  expect(top.every(({ isTopSelling }) => isTopSelling)).toBe(true);
});

test('returns related products of the same style without the product itself', async () => {
  const [related, unknown] = await Promise.all([
    getRelatedProducts('checkered-shirt', 4),
    getRelatedProducts('missing', 4),
  ]);
  expect(related).toHaveLength(4);
  expect(related.every(({ style }) => style === 'casual')).toBe(true);
  expect(related.some(({ id }) => id === 'checkered-shirt')).toBe(false);
  expect(unknown).toEqual([]);
});

test('returns reviews, the newest first', async () => {
  const [own, featured] = await Promise.all([
    getReviews('checkered-shirt'),
    getFeaturedReviews(6),
  ]);
  const dates = own.map(({ date }) => date);
  expect(own.length).toBeGreaterThanOrEqual(6);
  expect(own.every(({ productId }) => productId === 'checkered-shirt')).toBe(true);
  expect(dates).toEqual([...dates].sort().reverse());
  expect(featured).toHaveLength(6);
  expect(featured.every(({ rating }) => rating >= 4.5)).toBe(true);
  expect(new Set(featured.map(({ author }) => author)).size).toBe(6);
});
