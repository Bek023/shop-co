import { products } from './products';
import type { Review } from '../types/review';

const texts = [
  'Great quality and a perfect fit. I wear it almost every week now.',
  'The fabric feels soft and the stitching looks very durable.',
  'Exactly what I expected. Delivery was fast and the packaging was neat.',
  'Looks even better in person. The color is true to the photos.',
  'Comfortable for all day use and holds its shape after washing.',
  'A solid wardrobe staple. Would definitely buy it again in another color.',
  'The size guide was accurate and the material breathes well.',
  'Nice attention to detail. It pairs easily with everything I own.',
  'Warm yet light, ideal for the changing season. Very happy with it.',
  'The cut flatters my build and the fabric has a premium feel.',
  'Bought it as a gift and it was a huge hit. Excellent value for money.',
  'Simple, clean and versatile. Exactly the piece my closet was missing.',
];

const authors = [
  'Alex M.',
  'Jordan P.',
  'Sam K.',
  'Riley T.',
  'Casey L.',
  'Morgan D.',
  'Dana W.',
  'Taylor R.',
  'Jamie H.',
  'Quinn S.',
  'Avery B.',
  'Rowan F.',
];

const ratings = [5, 4.5, 4, 4.5, 5, 4, 3.5, 4, 5, 4.5, 4, 5];

export const reviews: Review[] = products.flatMap((product, productIndex) =>
  Array.from({ length: product.reviewCount }, (_, index) => {
    const i = (productIndex * 5 + index) % 12;
    const day = ((productIndex * 7 + index * 13) % 28) + 1;
    const month = ((productIndex * 3 + index * 5) % 8) + 1;
    return {
      id: `review-${product.id}-${index}`,
      productId: product.id,
      author: authors[i] as string,
      verified: index % 2 === 0,
      rating: ratings[i] as number,
      text: texts[i] as string,
      date: new Date(Date.UTC(2025, month - 1, day)).toISOString(),
    };
  }),
);
