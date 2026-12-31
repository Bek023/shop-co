# 42. ProductPage

**Bosqich:** 6. Product Detail
**Yarat:** `src/pages/ProductPage/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/ProductPage/ProductPage.test.tsx` (tayyor bo'ladi, tegma)

Breadcrumbs (Home, Shop, uslub, nom), Gallery + Info (oraliq 40px), `Tabs`: Product Details (tavsif, o'lchamlar, material matni), Rating & Reviews (default), FAQs (5 savol-javob), keyin "YOU MIGHT ALSO LIKE" (4 ta). Mavjud bo'lmagan id 404. Boshqa mahsulotga o'tilganda tanlovlar yangilanadi (`key={id}`). 1023px va pastda ustma-ust.

Aniq: FAQs bo'limi `Accordion defaultOpen={false}`. "YOU MIGHT ALSO LIKE" `<section aria-labelledby>` ichida `<h2>`, `ProductGrid scrollOnMobile`. Yuklanayotganda skeleton (`role="status"`, "Loading product"), xatoda HomePage'dagi kabi `role="alert"` va "Try again". Sharhlar yoki o'xshash mahsulotlar yuklanmasa ham mahsulot ko'rinadi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
