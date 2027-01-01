import { getOrderTotals } from './orderTotals';

test('counts the example from the design', () => {
  const lines = [
    { price: 145, quantity: 1 },
    { price: 180, quantity: 1 },
    { price: 240, quantity: 1 },
  ];
  expect(getOrderTotals(lines, 20)).toEqual({
    subtotal: 565,
    discount: 113,
    deliveryFee: 15,
    total: 467,
  });
});

test('has no delivery fee for an empty cart', () => {
  expect(getOrderTotals([], 20)).toEqual({
    subtotal: 0,
    discount: 0,
    deliveryFee: 0,
    total: 0,
  });
});

test('counts in cents and rounds the discount', () => {
  expect(getOrderTotals([{ price: 0.1, quantity: 3 }], 0)).toEqual({
    subtotal: 0.3,
    discount: 0,
    deliveryFee: 15,
    total: 15.3,
  });
  expect(getOrderTotals([{ price: 19.99, quantity: 3 }], 15)).toEqual({
    subtotal: 59.97,
    discount: 9,
    deliveryFee: 15,
    total: 65.97,
  });
});
