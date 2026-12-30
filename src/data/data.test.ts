import { dressStyles } from './dressStyles';
import { products } from './products';
import { reviews } from './reviews';

const colors = 'green red yellow orange cyan blue purple pink white black'.split(' ');
const sizes =
  'XX-Small X-Small Small Medium Large X-Large XX-Large 3X-Large 4X-Large'.split(' ');

test('has enough unique products in every group', () => {
  expect(products.length).toBeGreaterThanOrEqual(40);
  expect(new Set(products.map(({ id }) => id)).size).toBe(products.length);
  expect(new Set(products.map(({ name }) => name)).size).toBe(products.length);
  for (const type of ['t-shirts', 'shorts', 'shirts', 'hoodie', 'jeans']) {
    expect(products.filter((p) => p.type === type).length).toBeGreaterThanOrEqual(6);
  }
  for (const style of ['casual', 'formal', 'party', 'gym']) {
    expect(products.filter((p) => p.style === style).length).toBeGreaterThanOrEqual(10);
  }
  expect(products.filter((p) => p.isNew).length).toBeGreaterThanOrEqual(10);
  expect(products.filter((p) => p.isTopSelling).length).toBeGreaterThanOrEqual(10);
  expect(
    products.filter((p) => p.oldPrice !== undefined && p.oldPrice > p.price).length,
  ).toBeGreaterThanOrEqual(12);
});

test('every product has valid values', () => {
  for (const product of products) {
    expect(product.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(product.description.length).toBeGreaterThan(20);
    expect(product.price).toBeGreaterThanOrEqual(40);
    expect(product.price).toBeLessThanOrEqual(250);
    if (product.oldPrice !== undefined) {
      expect(product.oldPrice).toBeGreaterThan(product.price);
    }
    expect(product.rating).toBeGreaterThanOrEqual(3);
    expect(product.rating).toBeLessThanOrEqual(5);
    expect(Number.isInteger(product.rating * 2)).toBe(true);
    expect(product.images.length).toBeGreaterThanOrEqual(1);
    expect(product.images.length).toBeLessThanOrEqual(3);
    expect(product.images.every(Boolean)).toBe(true);
    expect(product.colors.length).toBeGreaterThan(0);
    expect(product.colors.every((color) => colors.includes(color))).toBe(true);
    expect(product.sizes.length).toBeGreaterThan(0);
    expect(product.sizes.every((size) => sizes.includes(size))).toBe(true);
  }
});

test('keeps the first two products', () => {
  expect(products[0]).toMatchObject({
    id: 'sleeve-striped-t-shirt',
    price: 130,
    oldPrice: 160,
    rating: 4.5,
  });
  expect(products[1]).toMatchObject({ id: 'checkered-shirt', price: 180, rating: 4.5 });
});

test('reviews match the products', () => {
  expect(new Set(reviews.map(({ id }) => id)).size).toBe(reviews.length);
  for (const product of products) {
    const own = reviews.filter((review) => review.productId === product.id);
    expect(own.length).toBeGreaterThanOrEqual(6);
    expect(own.length).toBe(product.reviewCount);
    expect(new Set(own.map(({ date }) => date)).size).toBe(own.length);
  }
  for (const review of reviews) {
    expect(new Date(review.date).toISOString()).toBe(review.date);
    expect(review.rating).toBeGreaterThanOrEqual(1);
    expect(review.rating).toBeLessThanOrEqual(5);
    expect(review.author).not.toBe('');
    expect(review.text.length).toBeGreaterThan(20);
    expect(typeof review.verified).toBe('boolean');
  }
  expect(reviews.filter(({ rating }) => rating > 4.5).length).toBeGreaterThanOrEqual(6);
});

test('has four dress styles', () => {
  expect(dressStyles.map(({ slug }) => slug)).toEqual([
    'casual',
    'formal',
    'party',
    'gym',
  ]);
  expect(dressStyles.map(({ name }) => name)).toEqual([
    'Casual',
    'Formal',
    'Party',
    'Gym',
  ]);
  expect(dressStyles.every(({ image }) => image !== '')).toBe(true);
});
