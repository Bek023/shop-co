# 49. ProfilePage va OrderList

**Bosqich:** 8. Sign Up, Login, Profil
**Yarat:** `src/pages/ProfilePage/`, `src/features/profile/OrderList/`, `src/components/layout/RequireAuth.tsx`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/ProfilePage/ProfilePage.test.tsx` (tayyor bo'ladi, tegma)

`RequireAuth`: kirmagan `/login` ga `state.from` bilan. Profil: ism, email, promo kod (ishlatilmagan bo'lsa), Log Out (`/` ga). OrderList: raqam (`/order/{raqam}` havolasi), sana, summa, holat; desktopda jadval, mobilda kartalar. Bo'sh: `EmptyState` + katalog.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
