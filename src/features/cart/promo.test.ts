import type { PublicUser } from '../../types/user';
import { findPromo } from './promo';

const user: PublicUser = {
  id: 'u1',
  name: 'Sam',
  email: 'sam@example.com',
  promoCode: 'WELCOME-AB12',
  promoUsed: false,
  createdAt: '2023-08-14T00:00:00.000Z',
};

test('finds a common code in any case and with spaces', () => {
  const result = { ok: true, code: 'SHOP20', percent: 20 };
  expect(findPromo('SHOP20', null)).toEqual(result);
  expect(findPromo('  shop 20 ', user)).toEqual(result);
});

test('gives the personal code only to its owner', () => {
  expect(findPromo('welcome-ab12', user)).toEqual({
    ok: true,
    code: 'WELCOME-AB12',
    percent: 20,
  });
  const unknown = { ok: false, error: 'unknown' };
  expect(findPromo('WELCOME-AB12', null)).toEqual(unknown);
  expect(findPromo('WELCOME-AB12', { ...user, promoCode: 'WELCOME-ZZ99' })).toEqual(
    unknown,
  );
});

test('rejects a used personal code, an unknown and an empty one', () => {
  expect(findPromo('WELCOME-AB12', { ...user, promoUsed: true })).toEqual({
    ok: false,
    error: 'used',
  });
  expect(findPromo('NOPE', user)).toEqual({ ok: false, error: 'unknown' });
  expect(findPromo('   ', user)).toEqual({ ok: false, error: 'unknown' });
  expect(findPromo('', { ...user, promoCode: '' })).toEqual({
    ok: false,
    error: 'unknown',
  });
});
