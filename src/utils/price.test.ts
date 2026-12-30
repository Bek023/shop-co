import { formatPrice, getDiscountPercent } from './price';

test('formats whole and fractional prices', () => {
  expect(formatPrice(130)).toBe('$130');
  expect(formatPrice(9.5)).toBe('$9.50');
});

test('calculates the discount from the old price', () => {
  expect(getDiscountPercent(130, 160)).toBe(19);
  expect(getDiscountPercent(120)).toBe(0);
  expect(getDiscountPercent(160, 130)).toBe(0);
});
