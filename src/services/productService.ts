import { products } from '../data/products';
import { reviews } from '../data/reviews';
import type { Product } from '../types/product';
import type { Review } from '../types/review';

const DELAY_MS = 150;

function delayed<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), DELAY_MS);
  });
}

export function getProducts(): Promise<Product[]> {
  return delayed(products);
}

export function getProduct(id: string): Promise<Product | null> {
  const found = products.find((product) => product.id === id) ?? null;
  return delayed(found);
}

export function getNewArrivals(limit: number): Promise<Product[]> {
  const arrivals = products.filter((product) => product.isNew).slice(0, limit);
  return delayed(arrivals);
}

export function getTopSelling(limit: number): Promise<Product[]> {
  const top = products.filter((product) => product.isTopSelling).slice(0, limit);
  return delayed(top);
}

export function getRelatedProducts(id: string, limit: number): Promise<Product[]> {
  const current = products.find((product) => product.id === id);
  if (!current) {
    return delayed([]);
  }
  const related = products
    .filter((product) => product.id !== id && product.style === current.style)
    .slice(0, limit);
  return delayed(related);
}

export function getReviews(productId: string): Promise<Review[]> {
  const sorted = reviews
    .filter((review) => review.productId === productId)
    .sort((a, b) => b.date.localeCompare(a.date));
  return delayed(sorted);
}

export function getFeaturedReviews(limit: number): Promise<Review[]> {
  const result: Review[] = [];
  const seenAuthors = new Set<string>();
  for (const review of reviews) {
    if (review.rating < 4.5) continue;
    if (seenAuthors.has(review.author)) continue;
    seenAuthors.add(review.author);
    result.push(review);
    if (result.length === limit) break;
  }
  return delayed(result);
}
