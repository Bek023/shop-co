import { createContext, useContext } from 'react';
import type { CartLine, CartLineKey } from './cartReducer';

export interface CartContextValue {
  lines: CartLine[];
  promoCode: string | null;
  count: number;
  add: (line: CartLine) => void;
  remove: (key: CartLineKey) => void;
  setQuantity: (key: CartLineKey, quantity: number) => void;
  applyPromo: (code: string) => void;
  removePromo: () => void;
  clear: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
