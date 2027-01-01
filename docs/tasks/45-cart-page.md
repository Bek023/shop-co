# 45. CartPage

**Bosqich:** 7. Cart
**Yarat:** `src/pages/CartPage/`, `src/features/cart/useCartDetails.ts`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/CartPage/CartPage.test.tsx` (tayyor bo'ladi, tegma)

- `useCartDetails()`: qatorlarni mahsulotlar bilan birlashtiradi, mavjud bo'lmagan mahsulot tashlab yuboriladi, `totals`, `discountPercent`. Boshqa foydalanuvchiga tegishli yoki ishlatilgan promo hisoblanmaydi.
- "YOUR CART" (`--font-heading` 40px, mobil 32px). Ustunlar 715px + 505px, oraliq 20px, 1023px va pastda ustma-ust. Go to Checkout (60px, `arrow-right`, oq ikonka) `/checkout`.
- Bo'sh savat: `EmptyState` + Go shopping.

- Aniq: Breadcrumbs (Home, Cart). Ro'yxat `<ul aria-label="Cart items">`. Bo'sh savat: "Your cart is empty", havola "Go shopping" (`/category/all`). Promo xatolari: "This promo code does not exist.", "This promo code has already been used.". Hisoblanmaydigan promo qo'llangan deb ko'rsatilmaydi. Yuklash xatosi HomePage'dagi kabi "Try again" bilan.
- `useCartDetails()` natijasi checkout sahifasida ham ishlatiladi: `items` (`product`, `line`), `totals`, `promoCode`, `discountPercent`, `loading`, `error`, `retry`.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
