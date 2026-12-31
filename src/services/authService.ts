import type { PublicUser, User } from '../types/user';
import { readStorage, writeStorage } from '../utils/storage';

const USERS_KEY = 'shopco.users';
const SESSION_KEY = 'shopco.session';
const PBKDF2_ITERATIONS = 100000;
const SALT_BYTES = 16;
const PROMO_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const PROMO_LENGTH = 6;

const encoder = new TextEncoder();

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export type AuthResult =
  | { ok: true; user: PublicUser }
  | { ok: false; error: 'email-taken' | 'invalid-credentials' };

function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const user = value as Record<string, unknown>;
  return (
    typeof user['id'] === 'string' &&
    typeof user['name'] === 'string' &&
    typeof user['email'] === 'string' &&
    typeof user['passwordHash'] === 'string' &&
    typeof user['salt'] === 'string' &&
    typeof user['promoCode'] === 'string' &&
    typeof user['promoUsed'] === 'boolean' &&
    typeof user['createdAt'] === 'string'
  );
}

function isUserList(value: unknown): value is User[] {
  return Array.isArray(value) && value.every(isUser);
}

function isSessionId(value: unknown): value is string | null {
  return value === null || typeof value === 'string';
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex: string): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(hex.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = parseInt(hex.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

function randomSalt(): Uint8Array<ArrayBuffer> {
  const salt = new Uint8Array(SALT_BYTES);
  crypto.getRandomValues(salt);
  return salt;
}

async function hashPassword(
  password: string,
  salt: Uint8Array<ArrayBuffer>,
): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITERATIONS },
    key,
    256,
  );
  return toHex(new Uint8Array(bits));
}

function generatePromoCode(): string {
  const bytes = new Uint8Array(PROMO_LENGTH);
  crypto.getRandomValues(bytes);
  let code = '';
  for (const byte of bytes) {
    code += PROMO_ALPHABET.charAt(byte % PROMO_ALPHABET.length);
  }
  return `WELCOME-${code}`;
}

function generateUniquePromoCode(users: User[]): string {
  let promoCode = generatePromoCode();
  while (users.some((user) => user.promoCode === promoCode)) {
    promoCode = generatePromoCode();
  }
  return promoCode;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function readUsers(): User[] {
  return readStorage(USERS_KEY, isUserList, []);
}

function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    promoCode: user.promoCode,
    promoUsed: user.promoUsed,
    createdAt: user.createdAt,
  };
}

export async function register(input: RegisterInput): Promise<AuthResult> {
  const email = normalizeEmail(input.email);
  const users = readUsers();
  if (users.some((user) => user.email === email)) {
    return { ok: false, error: 'email-taken' };
  }
  const salt = randomSalt();
  const passwordHash = await hashPassword(input.password, salt);
  const current = readUsers();
  if (current.some((user) => user.email === email)) {
    return { ok: false, error: 'email-taken' };
  }
  const user: User = {
    id: crypto.randomUUID(),
    name: input.name,
    email,
    passwordHash,
    salt: toHex(salt),
    promoCode: generateUniquePromoCode(current),
    promoUsed: false,
    createdAt: new Date().toISOString(),
  };
  writeStorage(USERS_KEY, [...current, user]);
  writeStorage(SESSION_KEY, user.id);
  return { ok: true, user: toPublicUser(user) };
}

export async function login(input: LoginInput): Promise<AuthResult> {
  const email = normalizeEmail(input.email);
  const user = readUsers().find((candidate) => candidate.email === email);
  if (!user) {
    return { ok: false, error: 'invalid-credentials' };
  }
  const passwordHash = await hashPassword(input.password, fromHex(user.salt));
  if (passwordHash !== user.passwordHash) {
    return { ok: false, error: 'invalid-credentials' };
  }
  writeStorage(SESSION_KEY, user.id);
  return { ok: true, user: toPublicUser(user) };
}

export function logout(): void {
  writeStorage(SESSION_KEY, null);
}

export function markPromoUsed(userId: string): void {
  const users = readUsers().map((user) =>
    user.id === userId ? { ...user, promoUsed: true } : user,
  );
  writeStorage(USERS_KEY, users);
}

export function getCurrentUser(): PublicUser | null {
  const userId = readStorage(SESSION_KEY, isSessionId, null);
  if (userId === null) {
    return null;
  }
  const user = readUsers().find((candidate) => candidate.id === userId);
  return user === undefined ? null : toPublicUser(user);
}
