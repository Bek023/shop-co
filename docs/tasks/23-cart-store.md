# 23. Savat holati

**Bosqich:** 7. Cart
**Yarat:** `src/store/cart/cartReducer.ts`, `src/store/cart/CartProvider.tsx`, `src/store/cart/useCart.ts`, `src/utils/storage.ts`
**O'zgartir:** `src/main.tsx` (provider)
**Test:** `src/store/cart/cart.test.tsx` (tayyor bo'ladi, tegma)

- `CartLine`: `productId, color, size, quantity`. `CartLineKey`: shuning `quantity` siz qismi. Ikkalasini `cartReducer.ts` dan export qil. Amallar: `add(line)`, `remove(key)`, `setQuantity(key, quantity)`, `applyPromo(code)`, `removePromo()`, `clear()` (promo ham tozalanadi).
- Bir xil mahsulot, rang va o'lcham: miqdor qo'shiladi, yangi qator ochilmaydi. Miqdor 1 dan 99 gacha.
- `useCart()`: `lines`, `promoCode: string | null`, `count` (miqdorlar yig'indisi) va amallar. Provider tashqarisida tushunarli xato (matnida `CartProvider` bor). Context alohida `src/store/cart/` faylida emas, `useCart.ts` da.
- localStorage kaliti `shopco.cart`, ichida `{ lines, promoCode }`. Har bir qatorning turi va miqdori (butun, 1 dan 99 gacha) tekshiriladi. `storage.ts`: `readStorage(key, isValid, fallback)` va `writeStorage`; buzilgan JSON yoki noto'g'ri shaklda fallback, yozishda ham xato otilmaydi. `isValid: (value: unknown) => value is T`.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
