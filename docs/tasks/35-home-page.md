# 35. HomePage

**Bosqich:** 4. Homepage
**Yarat:** `src/pages/HomePage/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/HomePage/HomePage.test.tsx` (tayyor bo'ladi, tegma)

Tartib: Hero, BrandsStrip, NEW ARRIVALS (4, View All `/category/all?new=1`), ajratuvchi chiziq, TOP SELLING (4, `/category/all`), DressStyleGrid, ReviewCarousel. Bloklar orasi 64–80px (mobil 40–50px). Ma'lumot `productService` + `useAsync`; xatoda matn va Try again tugmasi.

- Har blok `<section aria-labelledby>` (nomi o'z `<h2>` sarlavhasi).
- Xato bitta umumiy blok: `role="alert"`, matni "Something went wrong. Please try again.", tugma "Try again" hamma ma'lumotni qayta yuklaydi (`useAsync` ning `key` ini o'zgartirib).
- `/#brands` bilan boshqa sahifadan kelganda ham brendlar qatoriga aylanadi (sahifa `lazy` yuklangani uchun `ScrollToTop` uni topa olmaydi, `HomePage` ochilganda o'zi tekshiradi).

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
