import type { OrderTotals } from '../features/cart/orderTotals';

export interface OrderLine {
  productId: string;
  name: string;
  color: string;
  size: string;
  quantity: number;
  price: number;
}

export interface OrderContact {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export interface OrderAddress {
  country: string;
  city: string;
  street: string;
  postalCode: string;
}

export type OrderPaymentMethod = 'card' | 'cash';

export type OrderStatus = 'processing';

export interface Order {
  number: string;
  createdAt: string;
  userId?: string;
  lines: OrderLine[];
  contact: OrderContact;
  address: OrderAddress;
  paymentMethod: OrderPaymentMethod;
  totals: OrderTotals;
  discountPercent: number;
  status: OrderStatus;
}

export type CreateOrderInput = Omit<Order, 'number' | 'createdAt' | 'status'> & {
  promoCode: string | null;
};
