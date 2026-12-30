export type DressStyle = 'casual' | 'formal' | 'party' | 'gym';
export type ProductType = 't-shirts' | 'shorts' | 'shirts' | 'hoodie' | 'jeans';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: string[];
  sizes: string[];
  type: ProductType;
  style: DressStyle;
  isNew: boolean;
  isTopSelling: boolean;
}
