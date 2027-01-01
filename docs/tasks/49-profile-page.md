# 49. ProfilePage va OrderList

**Bosqich:** 8. Sign Up, Login, Profil
**Yarat:** `src/pages/ProfilePage/`, `src/features/profile/OrderList/`, `src/components/layout/RequireAuth.tsx`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/ProfilePage/ProfilePage.test.tsx` (tayyor bo'ladi, tegma)

`RequireAuth`: kirmagan `/login` ga `state.from` bilan. Profil: ism, email, promo kod (ishlatilmagan bo'lsa), Log Out (`/` ga). OrderList: raqam (`/order/{raqam}` havolasi), sana, summa, holat; desktopda jadval, mobilda kartalar. Bo'sh: `EmptyState` + katalog.

- `<RequireAuth>` sahifani `children` sifatida oladi; `state.from` satr: `pathname + search`.
- Aniq matnlar: h1 "My Profile", "Log Out", "You have no orders yet", "Start shopping" (`/category/all`), holat "Processing". Jadval nomi "Order history" (mobilda ham shu jadval, CSS bilan karta ko'rinishida).
- Log Out dan keyin `/` ochiladi, `/login` emas.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
