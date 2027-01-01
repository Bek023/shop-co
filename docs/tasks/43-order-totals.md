# 43. Hisob va promo kod mantig'i

**Bosqich:** 7. Cart
**Yarat:** `src/features/cart/orderTotals.ts`, `src/features/cart/promo.ts`, `src/data/promoCodes.ts`, `src/types/promo.ts`
**O'zgartir:** yo'q
**Test:** `src/features/cart/orderTotals.test.ts`, `src/features/cart/promo.test.ts` (tayyor bo'ladi, tegma)

- `getOrderTotals(lines: { price: number; quantity: number }[], discountPercent)`: `{ subtotal, discount, deliveryFee, total }`. Sentlarda hisobla. Delivery 15, bo'sh savatda 0. Misol: 565, 20% dan 113, 15, 467.
- `findPromo(code, user)`: harf kattaligi va bo'shliqlar farqsiz. Umumiy kodlar `promoCodes` da (`SHOP20` 20%). Shaxsiy kod faqat egasiga va `promoUsed` bo'lmaganda. Natija: `{ ok: true, code, percent }` yoki `{ ok: false, error: 'unknown' | 'used' }`.

- Shaxsiy kod chegirmasi ham 20% (saytdagi "Sign up and get 20% off" va'dasi). Bo'sh kod `unknown`.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
