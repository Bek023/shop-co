# 34. ReviewCard va ReviewCarousel

**Bosqich:** 4. Homepage
**Yarat:** `src/features/reviews/ReviewCard/`, `src/features/home/ReviewCarousel/`
**O'zgartir:** yo'q
**Test:** `src/features/reviews/ReviewCard/ReviewCard.test.tsx` (tayyor bo'ladi, tegma)

- ReviewCard: `review`, `showDate?`. 1px chegara, radius 20px, padding `28px 32px` (mobil 24px); `Rating showValue={false}`, ism 20px `--font-bold` + `verified.svg` (alt "Verified"), matn 16px/22px `--color-text-secondary`, sana "Posted on August 14, 2023" (UTC, `Intl.DateTimeFormat('en-US')`).
- ReviewCarousel: "OUR HAPPY CUSTOMERS" chapda, o'ngda Previous va Next (`arrow-left.svg`, `arrow-right.svg`, 44px). Karta 400px, oraliq 20px, desktopda konteynerga 3 ta, chetdagilar `filter: blur(2px)` va opacity bilan xira. Mobil: 1 ta karta to'liq enda.
- Native gorizontal scroll + `scroll-snap`; tugmalar bitta karta siljitadi; boshida va oxirida tegishli tugma `disabled`. Region `aria-label`, klaviatura bilan aylanadi.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
