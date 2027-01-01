import { act, renderHook } from '@testing-library/react';
import { readStorage, writeStorage } from '../../utils/storage';
import { CartProvider } from './CartProvider';
import { useCart } from './useCart';

const line = { productId: 'shirt', color: 'red', size: 'Small', quantity: 2 };
const key = { productId: 'shirt', color: 'red', size: 'Small' };
const setup = () => renderHook(() => useCart(), { wrapper: CartProvider }).result;

beforeEach(() => localStorage.clear());

test('adds lines and joins the same ones', () => {
  const cart = setup();
  expect(cart.current).toMatchObject({ lines: [], promoCode: null, count: 0 });
  act(() => cart.current.add(line));
  act(() => cart.current.add({ ...line, quantity: 1 }));
  act(() => cart.current.add({ ...line, size: 'Large', quantity: 1 }));
  expect(cart.current.lines).toEqual([
    { ...line, quantity: 3 },
    { ...line, size: 'Large', quantity: 1 },
  ]);
  expect(cart.current.count).toBe(4);
});

test('keeps the quantity between 1 and 99', () => {
  const cart = setup();
  act(() => cart.current.add({ ...line, quantity: 98 }));
  act(() => cart.current.add({ ...line, quantity: 5 }));
  expect(cart.current.count).toBe(99);
  act(() => cart.current.setQuantity(key, 0));
  expect(cart.current.count).toBe(1);
  act(() => cart.current.setQuantity(key, 500));
  expect(cart.current.count).toBe(99);
  act(() => cart.current.setQuantity({ ...key, size: 'Large' }, 7));
  expect(cart.current.lines).toHaveLength(1);
});

test('removes a line, changes the promo code and clears everything', () => {
  const cart = setup();
  act(() => {
    cart.current.add(line);
    cart.current.add({ ...line, color: 'blue' });
    cart.current.applyPromo('SHOP20');
  });
  act(() => cart.current.remove(key));
  expect(cart.current.lines).toEqual([{ ...line, color: 'blue' }]);
  expect(cart.current.promoCode).toBe('SHOP20');
  act(() => cart.current.removePromo());
  expect(cart.current.promoCode).toBeNull();
  act(() => cart.current.applyPromo('SHOP20'));
  act(() => cart.current.clear());
  expect(cart.current).toMatchObject({ lines: [], promoCode: null, count: 0 });
});

test('restores the cart and survives broken storage', () => {
  const first = setup();
  act(() => first.current.add(line));
  act(() => first.current.applyPromo('SHOP20'));
  expect(setup().current).toMatchObject({ lines: [line], promoCode: 'SHOP20', count: 2 });
  for (const broken of [
    '{',
    'null',
    '[]',
    '{"lines":5,"promoCode":null}',
    '{"lines":[{"productId":1}],"promoCode":null}',
    '{"lines":[{"productId":"a","color":"b","size":"c","quantity":-4}],"promoCode":null}',
  ]) {
    localStorage.setItem('shopco.cart', broken);
    expect(setup().current).toMatchObject({ lines: [], promoCode: null, count: 0 });
  }
});

test('storage helpers never throw', () => {
  const isNumber = (value: unknown): value is number => typeof value === 'number';
  expect(readStorage('missing', isNumber, 1)).toBe(1);
  writeStorage('number', 5);
  expect(readStorage('number', isNumber, 1)).toBe(5);
  writeStorage('number', 'text');
  expect(readStorage('number', isNumber, 1)).toBe(1);
  const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Full');
  });
  expect(() => writeStorage('number', 5)).not.toThrow();
  spy.mockRestore();
});

test('needs the provider', () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
  expect(() => renderHook(() => useCart())).toThrow(/CartProvider/);
  spy.mockRestore();
});
