# 20. Mock ma'lumotlar

**Bosqich:** 1. Ma'lumotlar
**Yarat:** `src/types/review.ts`, `src/data/reviews.ts`, `src/data/dressStyles.ts`
**O'zgartir:** `src/data/products.ts`
**Test:** `src/data/data.test.ts` (tayyor bo'ladi, tegma)

- `products`: kamida 40 ta mahsulot. Mavjud ikkitasining `id`, narx va reytingi o'zgarmaydi. Rasmlar `src/assets/images/products/` dan, bitta rasm bir nechta mahsulotda takrorlanishi mumkin; har mahsulotda 1 dan 3 gacha rasm.
- Har `type` da kamida 6 ta, har `style` da kamida 10 ta mahsulot; kamida 10 tasi `isNew`, 10 tasi `isTopSelling`, 12 tasida `oldPrice > price`. Narx 40 dan 250 gacha, reyting 3 dan 5 gacha 0.5 qadam bilan.
- `colors` faqat shulardan: green, red, yellow, orange, cyan, blue, purple, pink, white, black. `sizes` faqat: XX-Small, X-Small, Small, Medium, Large, X-Large, XX-Large, 3X-Large, 4X-Large.
- `Review`: `id, productId, author, verified, rating, text, date` (ISO). `reviews`: har mahsulotga kamida 6 ta, sanalari har xil. 12 ta matn va muallif andozasidan `products.flatMap` bilan yig', `Math.random` va `Date.now` ishlatma.
- `Review.rating` 3 dan 5 gacha 0.5 qadam bilan, `id` lar takrorlanmaydi; bitta mahsulotda mualliflar ketma-ket almashadi. `date`: `toISOString()` ko'rinishi (`2025-08-14T00:00:00.000Z`), bir mahsulotda takrorlanmaydi. Har mahsulotga `reviewCount` ta sharh yig'.
- `reviewCount` (kamida 6) shu mahsulotning `reviews` dagi soniga teng bo'lsin.
- `dressStyles`: `slug, name, image` (casual, formal, party, gym; rasmlar `src/assets/images/styles/`), shu tartibda, `name`: Casual, Formal, Party, Gym. `DressStyleInfo` interface'ini export qil.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
