import checkeredShirt from '../assets/images/checkered-shirt.webp';
import sleeveStripedTShirt from '../assets/images/sleeve-striped-t-shirt.webp';
import type { Product } from '../types/product';

export const products: Product[] = [
  {
    id: 'sleeve-striped-t-shirt',
    name: 'Sleeve Striped T-shirt',
    description: 'A soft cotton t-shirt with contrast sleeves and vertical stripes.',
    price: 130,
    oldPrice: 160,
    rating: 4.5,
    reviewCount: 6,
    images: [sleeveStripedTShirt],
    colors: ['orange', 'black'],
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
    type: 't-shirts',
    style: 'casual',
    isNew: true,
    isTopSelling: false,
  },
  {
    id: 'checkered-shirt',
    name: 'Checkered Shirt',
    description: 'A classic checkered shirt with a regular fit.',
    price: 180,
    rating: 4.5,
    reviewCount: 6,
    images: [checkeredShirt],
    colors: ['red', 'blue'],
    sizes: ['Small', 'Medium', 'Large', 'X-Large'],
    type: 'shirts',
    style: 'casual',
    isNew: true,
    isTopSelling: false,
  },
];
