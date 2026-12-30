# 24. Foydalanuvchi va sessiya

**Bosqich:** 8. Sign Up, Login, Profil
**Yarat:** `src/services/authService.ts`, `src/store/session/SessionProvider.tsx`, `src/store/session/useSession.ts`, `src/types/user.ts`
**O'zgartir:** `src/main.tsx` (provider)
**Test:** `src/store/session/session.test.tsx` (tayyor bo'ladi, tegma)

Namoyish darajasidagi yechim, haqiqiy xavfsizlik bermaydi.
- `User`: `id, name, email, passwordHash, salt, promoCode, promoUsed, createdAt`. Parol ochiq saqlanmaydi: `crypto.subtle` PBKDF2-SHA256, tasodifiy salt.
- `register({name,email,password})`, `login({email,password})`, `logout()`, `markPromoUsed(userId)`. Email kichik harfda solishtiriladi. Xatolar natija sifatida: `{ ok: false, error: 'email-taken' | 'invalid-credentials' }`; kirishda email yoki parol xatosi farqlanmaydi.
- Ro'yxatdan o'tganda takrorlanmas 20% promo kod beriladi (`WELCOME-` + 6 belgi) va foydalanuvchi tizimga kiradi.
- Kalitlar: `shopco.users`, `shopco.session` (faqat foydalanuvchi id). `useSession()`: `user` (hash va salt'siz), `register`, `login`, `logout`.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
