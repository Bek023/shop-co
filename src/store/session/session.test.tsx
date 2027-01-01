import { act, renderHook } from '@testing-library/react';
import { markPromoUsed } from '../../services/authService';
import { SessionProvider } from './SessionProvider';
import { useSession } from './useSession';

const ann = { name: 'Ann', email: 'Ann@Example.com', password: 'test-password-1' };
const setup = () => renderHook(() => useSession(), { wrapper: SessionProvider }).result;
type Session = ReturnType<typeof setup>;
const register = (session: Session, input = ann) =>
  act(async () => session.current.register(input));
const login = (session: Session, email: string, password: string) =>
  act(async () => session.current.login({ email, password }));

beforeEach(() => localStorage.clear());

test('registers, signs in and gives a promo code', async () => {
  const session = setup();
  expect(session.current.user).toBeNull();
  expect(await register(session)).toMatchObject({ ok: true });
  expect(session.current.user).toMatchObject({
    name: 'Ann',
    email: 'ann@example.com',
    promoUsed: false,
  });
  expect(session.current.user?.promoCode).toMatch(/^WELCOME-[A-Z0-9]{6}$/);
  expect(session.current.user).not.toHaveProperty('passwordHash');
  expect(session.current.user).not.toHaveProperty('salt');
});

test('never stores the password and salts every hash', async () => {
  const session = setup();
  await register(session);
  await register(session, { ...ann, email: 'bob@example.com' });
  const text = JSON.stringify({ ...localStorage });
  expect(text).not.toContain(ann.password);
  const users = JSON.parse(localStorage.getItem('shopco.users') ?? '[]');
  expect(users).toHaveLength(2);
  expect(users[0].passwordHash).not.toBe(users[1].passwordHash);
  expect(users[0].salt).not.toBe(users[1].salt);
  expect(users[0].promoCode).not.toBe(users[1].promoCode);
  expect(JSON.parse(localStorage.getItem('shopco.session') ?? 'null')).toBe(users[1].id);
});

test('refuses a taken email in any case', async () => {
  const session = setup();
  await register(session);
  expect(await register(session, { ...ann, email: ' ANN@example.com ' })).toEqual({
    ok: false,
    error: 'email-taken',
  });
});

test('logs out, in and keeps the session after a reload', async () => {
  const session = setup();
  await register(session);
  act(() => session.current.logout());
  expect(session.current.user).toBeNull();
  expect(setup().current.user).toBeNull();
  const wrong = { ok: false, error: 'invalid-credentials' };
  expect(await login(session, 'ann@example.com', 'wrong')).toEqual(wrong);
  expect(await login(session, 'nobody@example.com', ann.password)).toEqual(wrong);
  expect(session.current.user).toBeNull();
  expect(await login(session, 'ANN@example.com', ann.password)).toMatchObject({
    ok: true,
  });
  expect(session.current.user?.name).toBe('Ann');
  expect(setup().current.user?.name).toBe('Ann');
});

test('refresh shows a used promo code', async () => {
  const session = setup();
  await register(session);
  markPromoUsed(session.current.user?.id ?? '');
  act(() => session.current.refresh());
  expect(session.current.user?.promoUsed).toBe(true);
});

test('survives broken storage and needs the provider', () => {
  localStorage.setItem('shopco.users', '[{"id":1}]');
  localStorage.setItem('shopco.session', '"1"');
  expect(setup().current.user).toBeNull();
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
  expect(() => renderHook(() => useSession())).toThrow(/SessionProvider/);
  spy.mockRestore();
});
