# 33. Homepage mahsulot va uslub bloklari

**Bosqich:** 4. Homepage
**Yarat:** `src/features/home/ProductSection/`, `src/features/home/DressStyleGrid/`
**O'zgartir:** yo'q

- ProductSection: `title`, `products`, `loading`, `viewAllTo`. Sarlavha `<h2>` markazda, `--font-heading` 48px (mobil 32px); to'r 55px pastda (mobil 32px); View All havolasi 218 x 52px outline ko'rinishda (mobil to'liq en, 46px). `ProductGrid columns={4} scrollOnMobile`.
- DressStyleGrid: `--color-gray` blok, radius 40px (mobil 20px), padding `70px 64px`; sarlavha "BROWSE BY DRESS STYLE". 2 qator, balandlik 289px, oraliq 20px: Casual 407 + Formal 684, Party 684 + Gym 407 (nisbat `fr` bilan). Plitka: oq fon, radius 20px, nom chap yuqorida (36px `--font-bold`, 24px/36px), rasm o'ng tomonda, `/category/{slug}`. Mobil: 1 ustun, 190px, nom 24px, blok padding `40px 24px`.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` xatosiz o'tsa.
