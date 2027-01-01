export interface Review {
  id: string;
  productId: string;
  author: string;
  verified: boolean;
  rating: number;
  text: string;
  date: string;
}
