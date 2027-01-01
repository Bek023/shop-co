export interface OrderLine {
  price: number;
  quantity: number;
}

export interface OrderTotals {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

export const DELIVERY_FEE = 15;

export function getOrderTotals(lines: OrderLine[], discountPercent: number): OrderTotals {
  const subtotalCents = lines.reduce(
    (sum, line) => sum + Math.round(line.price * 100) * line.quantity,
    0,
  );
  const discountCents = Math.round((subtotalCents * discountPercent) / 100);
  const deliveryCents = lines.length === 0 ? 0 : DELIVERY_FEE * 100;
  return {
    subtotal: subtotalCents / 100,
    discount: discountCents / 100,
    deliveryFee: deliveryCents / 100,
    total: (subtotalCents - discountCents + deliveryCents) / 100,
  };
}
