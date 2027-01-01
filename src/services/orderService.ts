import type { OrderTotals } from '../features/cart/orderTotals';
import type {
  CreateOrderInput,
  Order,
  OrderAddress,
  OrderContact,
  OrderLine,
} from '../types/order';
import { getCurrentUser, markPromoUsed } from './authService';
import { readStorage, writeStorage } from '../utils/storage';

const ORDERS_KEY = 'shopco.orders';
const NUMBER_DIGITS = 6;

function isOrderLine(value: unknown): value is OrderLine {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const line = value as Record<string, unknown>;
  return (
    typeof line['productId'] === 'string' &&
    typeof line['name'] === 'string' &&
    typeof line['color'] === 'string' &&
    typeof line['size'] === 'string' &&
    typeof line['quantity'] === 'number' &&
    typeof line['price'] === 'number'
  );
}

function isOrderContact(value: unknown): value is OrderContact {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const contact = value as Record<string, unknown>;
  return (
    typeof contact['firstName'] === 'string' &&
    typeof contact['lastName'] === 'string' &&
    typeof contact['phone'] === 'string' &&
    typeof contact['email'] === 'string'
  );
}

function isOrderAddress(value: unknown): value is OrderAddress {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const address = value as Record<string, unknown>;
  return (
    typeof address['country'] === 'string' &&
    typeof address['city'] === 'string' &&
    typeof address['street'] === 'string' &&
    typeof address['postalCode'] === 'string'
  );
}

function isOrderTotals(value: unknown): value is OrderTotals {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const totals = value as Record<string, unknown>;
  return (
    typeof totals['subtotal'] === 'number' &&
    typeof totals['discount'] === 'number' &&
    typeof totals['deliveryFee'] === 'number' &&
    typeof totals['total'] === 'number'
  );
}

function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const order = value as Record<string, unknown>;
  if (
    typeof order['number'] !== 'string' ||
    typeof order['createdAt'] !== 'string' ||
    (order['userId'] !== undefined && typeof order['userId'] !== 'string') ||
    typeof order['discountPercent'] !== 'number' ||
    order['status'] !== 'processing' ||
    !Array.isArray(order['lines']) ||
    !order['lines'].every(isOrderLine) ||
    !isOrderContact(order['contact']) ||
    !isOrderAddress(order['address']) ||
    (order['paymentMethod'] !== 'card' && order['paymentMethod'] !== 'cash') ||
    !isOrderTotals(order['totals'])
  ) {
    return false;
  }
  return true;
}

function isOrderList(value: unknown): value is Order[] {
  return Array.isArray(value) && value.every(isOrder);
}

function readOrders(): Order[] {
  return readStorage(ORDERS_KEY, isOrderList, []);
}

function randomDigits(): string {
  const bytes = new Uint8Array(NUMBER_DIGITS);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte % 10).join('');
}

function generateNumber(orders: Order[]): string {
  let number = `SC-${randomDigits()}`;
  while (orders.some((order) => order.number === number)) {
    number = `SC-${randomDigits()}`;
  }
  return number;
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const orders = readOrders();
  const order: Order = {
    number: generateNumber(orders),
    createdAt: new Date().toISOString(),
    userId: input.userId,
    lines: input.lines.map((line) => ({
      productId: line.productId,
      name: line.name,
      color: line.color,
      size: line.size,
      quantity: line.quantity,
      price: line.price,
    })),
    contact: {
      firstName: input.contact.firstName,
      lastName: input.contact.lastName,
      phone: input.contact.phone,
      email: input.contact.email,
    },
    address: {
      country: input.address.country,
      city: input.address.city,
      street: input.address.street,
      postalCode: input.address.postalCode,
    },
    paymentMethod: input.paymentMethod,
    totals: {
      subtotal: input.totals.subtotal,
      discount: input.totals.discount,
      deliveryFee: input.totals.deliveryFee,
      total: input.totals.total,
    },
    discountPercent: input.discountPercent,
    status: 'processing',
  };
  writeStorage(ORDERS_KEY, [...orders, order]);
  const user = getCurrentUser();
  if (
    input.userId !== undefined &&
    user !== null &&
    input.userId === user.id &&
    input.promoCode === user.promoCode
  ) {
    markPromoUsed(user.id);
  }
  return order;
}

export async function getOrder(number: string): Promise<Order | null> {
  const found = readOrders().find((order) => order.number === number) ?? null;
  return found;
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  return readOrders()
    .filter((order) => order.userId === userId)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}
