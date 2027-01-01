import { useState } from 'react';
import { useAsync } from '../../hooks/useAsync';
import { getProducts } from '../../services/productService';
import type { CartLine } from '../../store/cart/cartReducer';
import { useCart } from '../../store/cart/useCart';
import { useSession } from '../../store/session/useSession';
import type { Product } from '../../types/product';
import { getOrderTotals } from './orderTotals';
import { findPromo } from './promo';

export interface CartDetailsItem {
  product: Product;
  line: CartLine;
}

export function useCartDetails() {
  const [attempt, setAttempt] = useState(0);
  const products = useAsync(() => getProducts(), `products-${attempt}`);
  const { lines, promoCode } = useCart();
  const { user } = useSession();

  const items: CartDetailsItem[] = [];
  for (const line of lines) {
    const product = products.data?.find((item) => item.id === line.productId);
    if (product !== undefined) {
      items.push({ product, line });
    }
  }

  const promo = promoCode === null ? null : findPromo(promoCode, user);
  const discountPercent = promo !== null && promo.ok ? promo.percent : 0;
  const appliedCode = promo !== null && promo.ok ? promo.code : null;
  const totals = getOrderTotals(
    items.map((item) => ({ price: item.product.price, quantity: item.line.quantity })),
    discountPercent,
  );

  return {
    items,
    totals,
    promoCode: appliedCode,
    discountPercent,
    loading: products.loading,
    error: products.error,
    retry: () => setAttempt((value) => value + 1),
  };
}
