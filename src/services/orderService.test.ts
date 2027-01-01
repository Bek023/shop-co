import type { CreateOrderInput } from '../types/order';
import { getCurrentUser, register } from './authService';
import { createOrder, getOrder, getUserOrders } from './orderService';

const input: CreateOrderInput = {
  lines: [
    {
      productId: 'courage',
      name: 'Courage T-shirt',
      color: 'white',
      size: 'Large',
      quantity: 2,
      price: 90,
    },
  ],
  contact: {
    firstName: 'Sam',
    lastName: 'Lee',
    phone: '+1 555 010 9999',
    email: 'sam@example.com',
  },
  address: {
    country: 'Norway',
    city: 'Oslo',
    street: 'Main street 1',
    postalCode: '0150',
  },
  paymentMethod: 'cash',
  totals: { subtotal: 180, discount: 36, deliveryFee: 15, total: 159 },
  discountPercent: 20,
  promoCode: null,
};

beforeEach(() => localStorage.clear());
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

test('saves the order and finds it by the number', async () => {
  const order = await createOrder(input);
  expect(order.number).toMatch(/^SC-\d{6}$/);
  expect(order).toMatchObject({
    lines: input.lines,
    contact: input.contact,
    address: input.address,
    paymentMethod: 'cash',
    totals: input.totals,
    discountPercent: 20,
    status: 'processing',
  });
  expect(order.userId).toBeUndefined();
  expect(Number.isNaN(Date.parse(order.createdAt))).toBe(false);
  expect(await getOrder(order.number)).toEqual(order);
  expect(await getOrder('SC-000000x')).toBeNull();
});

test('never repeats a number', async () => {
  const numbers = new Set<string>();
  for (let index = 0; index < 30; index += 1) {
    numbers.add((await createOrder(input)).number);
  }
  expect(numbers.size).toBe(30);
});

test('gives only the orders of the user, the newest first', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-01-01T10:00:00Z'));
  const old = await createOrder({ ...input, userId: 'u1' });
  vi.setSystemTime(new Date('2026-01-02T10:00:00Z'));
  await createOrder({ ...input, userId: 'u2' });
  await createOrder(input);
  const latest = await createOrder({ ...input, userId: 'u1' });
  const orders = await getUserOrders('u1');
  expect(orders.map((order) => order.number)).toEqual([latest.number, old.number]);
  expect(await getUserOrders('nobody')).toEqual([]);
});

test('marks only the personal promo code as used', async () => {
  await register({ name: 'Sam', email: 'sam@example.com', password: 'test-password-1' });
  const user = getCurrentUser()!;
  await createOrder({ ...input, userId: user.id, promoCode: 'SHOP20' });
  expect(getCurrentUser()?.promoUsed).toBe(false);
  await createOrder({ ...input, userId: user.id, promoCode: user.promoCode });
  expect(getCurrentUser()?.promoUsed).toBe(true);
});

test('does not save anything that is not in the order type', async () => {
  const extra = { ...input, cardNumber: '4242424242424242', cvc: '123' };
  await createOrder(extra);
  const text = JSON.stringify({ ...localStorage });
  expect(text).not.toContain('4242424242424242');
  expect(text).not.toContain('cvc');
});

test('survives broken storage', async () => {
  localStorage.setItem('shopco.orders', '{"broken":');
  expect(await getUserOrders('u1')).toEqual([]);
  localStorage.setItem('shopco.orders', '[{"number":1}]');
  expect(await getOrder('SC-111111')).toBeNull();
  const order = await createOrder(input);
  expect(await getOrder(order.number)).toEqual(order);
});
