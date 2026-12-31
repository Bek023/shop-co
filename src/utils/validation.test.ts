import {
  cardExpiry,
  cardNumber,
  cvc,
  email,
  minLength,
  phone,
  postalCode,
  required,
} from './validation';

test('required needs some text', () => {
  expect(required('')).toBe('This field is required.');
  expect(required('   ')).toBe('This field is required.');
  expect(required('a')).toBeUndefined();
});

test('every other check also asks for a value', () => {
  const now = new Date(2026, 0, 15);
  for (const check of [email, minLength(8), phone, postalCode, cardNumber, cvc]) {
    expect(check('')).toBe('This field is required.');
  }
  expect(cardExpiry('', now)).toBe('This field is required.');
});

test.each(['sam@example.com', ' sam.lee+shop@mail.example.co '])('email %s', (value) => {
  expect(email(value)).toBeUndefined();
});
test.each(['sam', 'sam@', '@example.com', 'sam@example', 'a b@example.com', 'a@b@c.com'])(
  'wrong email %s',
  (value) => {
    expect(email(value)).toBe('Enter a valid email address.');
  },
);

test('minLength counts the characters', () => {
  expect(minLength(8)('1234567')).toBe('Use at least 8 characters.');
  expect(minLength(8)('12345678')).toBeUndefined();
});

test('phone allows the usual signs and 7 to 15 digits', () => {
  for (const value of ['+1 (555) 010-9999', '5550199', '+998 90 000 00 00']) {
    expect(phone(value)).toBeUndefined();
  }
  for (const value of ['12345', 'call me', '1234567890123456', '555+0199']) {
    expect(phone(value)).toBe('Enter a valid phone number.');
  }
});

test('postalCode has 3 to 10 letters, digits, spaces or dashes', () => {
  for (const value of ['100000', 'SW1A 1AA', '12345-678']) {
    expect(postalCode(value)).toBeUndefined();
  }
  for (const value of ['12', '12345678901', '12_34', '---']) {
    expect(postalCode(value)).toBe('Enter a valid postal code.');
  }
});

test('cardNumber checks the length and the Luhn sum', () => {
  for (const value of ['4242 4242 4242 4242', '4222222222222', '378282246310005']) {
    expect(cardNumber(value)).toBeUndefined();
  }
  for (const value of [
    '4242 4242 4242 4241',
    '4242',
    '4242x4242x4242x4242',
    '0'.repeat(20),
  ]) {
    expect(cardNumber(value)).toBe('Enter a valid card number.');
  }
});

test('cardExpiry accepts the current month and rejects the past', () => {
  const now = new Date(2026, 4, 31);
  expect(cardExpiry('05/26', now)).toBeUndefined();
  expect(cardExpiry('01/27', now)).toBeUndefined();
  expect(cardExpiry('04/26', now)).toBe('This card has expired.');
  for (const value of ['13/27', '00/27', '5/26', '0526', '05-26']) {
    expect(cardExpiry(value, now)).toBe('Use the MM/YY format.');
  }
});

test('cvc has 3 or 4 digits', () => {
  expect(cvc('123')).toBeUndefined();
  expect(cvc('1234')).toBeUndefined();
  for (const value of ['12', '12345', '12a']) {
    expect(cvc(value)).toBe('Enter a valid security code.');
  }
});
