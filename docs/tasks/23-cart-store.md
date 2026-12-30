# 23. Savat holati

**Bosqich:** 7. Cart
**Yarat:** `src/store/cart/cartReducer.ts`, `src/store/cart/CartProvider.tsx`, `src/store/cart/useCart.ts`, `src/utils/storage.ts`
**O'zgartir:** `src/main.tsx` (provider)
**Test:** `src/store/cart/cart.test.tsx` (tayyor bo'ladi, tegma)

- `CartLine`: `productId, color, size, quantity`. Amallar: `add`, `remove`, `setQuantity`, `applyPromo(code)`, `removePromo`, `clear`.
- Bir xil mahsulot, rang va o'lcham: miqdor qo'shiladi, yangi qator ochilmaydi. Miqdor 1 dan 99 gacha.
- `useCart()`: holat, amallar va `count` (miqdorlar yig'indisi). Provider tashqarisida tushunarli xato.
- localStorage kaliti `shopco.cart`. `storage.ts`: `readStorage(key, isValid, fallback)` va `writeStorage`; buzilgan JSON yoki noto'g'ri shaklda fallback, xato otilmaydi.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
