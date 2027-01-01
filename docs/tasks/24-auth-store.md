# 24. Foydalanuvchi va sessiya

**Bosqich:** 8. Sign Up, Login, Profil
**Yarat:** `src/services/authService.ts`, `src/store/session/SessionProvider.tsx`, `src/store/session/useSession.ts`, `src/types/user.ts`
**O'zgartir:** `src/main.tsx` (provider)
**Test:** `src/store/session/session.test.tsx` (tayyor bo'ladi, tegma)

Namoyish darajasidagi yechim, haqiqiy xavfsizlik bermaydi.

- `User`: `id, name, email, passwordHash, salt, promoCode, promoUsed, createdAt`. Parol ochiq saqlanmaydi: `crypto.subtle` PBKDF2-SHA256, tasodifiy salt.
- `register({name,email,password})`, `login({email,password})`, `logout()`, `markPromoUsed(userId)`. Email chetidagi bo'shliqlarsiz, kichik harfda saqlanadi va solishtiriladi. `register` va `login` `Promise` qaytaradi. Muvaffaqiyat: `{ ok: true, user: PublicUser }`. Xatolar natija sifatida: `{ ok: false, error: 'email-taken' | 'invalid-credentials' }`; kirishda email yoki parol xatosi farqlanmaydi.
- Ro'yxatdan o'tganda takrorlanmas 20% promo kod beriladi (`WELCOME-` + 6 ta A-Z yoki 0-9, `crypto.getRandomValues` bilan) va foydalanuvchi tizimga kiradi.
- Kalitlar: `shopco.users`, `shopco.session` (faqat foydalanuvchi id). O'qishda `storage.ts` ishlatiladi, noto'g'ri shakl e'tiborsiz. `PublicUser` = `Omit<User, 'passwordHash' | 'salt'>`. `getCurrentUser(): PublicUser | null` ham `authService` da.
- `useSession()`: `user: PublicUser | null`, `register`, `login`, `logout`, `refresh` (foydalanuvchini xotiradan qayta o'qiydi). Provider tashqarisida matnida `SessionProvider` bor xato. Context `useSession.ts` da.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
