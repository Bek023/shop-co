# 41. ReviewsSection

**Bosqich:** 6. Product Detail
**Yarat:** `src/features/reviews/ReviewsSection/`
**O'zgartir:** yo'q
**Test:** `src/features/reviews/ReviewsSection/ReviewsSection.test.tsx` (tayyor bo'ladi, tegma)

Props: `reviews`. "All Reviews (451)" (24px, son 16px xira), o'ngda filtr tugmasi (baho bo'yicha: All, 5, 4, 3 yulduz), `Select` (Latest, Oldest, Highest rated), Write a Review (qora, 166 x 48px; "Reviews are not available in this demo" toast). 2 ustun (mobil 1), oraliq 20px, `ReviewCard showDate`. Boshida 6 ta; Load More Reviews yana 6 ta qo'shadi, tugaganda yo'qoladi. Saralash sana bo'yicha.

Aniq: sarlavha `<h2>`. Filtr ham `Select` (`label="Filter by rating"`): All ratings, 5 stars, 4 stars, 3 stars; "4 stars" 4.0 va 4.5 ni oladi (butun qismi bo'yicha). Saralash `label="Sort reviews"`; "Highest rated" da baho teng bo'lsa yangisi oldin. Filtr yoki saralash o'zgarsa yana 6 tadan boshlanadi. Sharh yo'q bo'lsa "No reviews yet.", filtrda topilmasa "No reviews with this rating."

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
