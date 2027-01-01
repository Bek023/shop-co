# 44. CartItem va OrderSummary

**Bosqich:** 7. Cart
**Yarat:** `src/features/cart/CartItem/`, `src/features/cart/OrderSummary/`
**O'zgartir:** yo'q
**Test:** `src/features/cart/OrderSummary/OrderSummary.test.tsx` (tayyor bo'ladi, tegma)

- CartItem: rasm 124px (radius `--radius-small`, mobil 99px), nom 20px (mobil 16px) havola, "Size: Large", "Color: White" (14px), narx 24px (mobil 20px), o'chirish (`trash.svg`, `aria-label="Remove {nom}"`), `QuantityStepper size="sm"`. Ro'yxat ramkasi 1px, radius 20px, padding `20px 24px`, qatorlar orasida chiziq.
- OrderSummary: `totals`, `discountPercent`, `children`. "Order Summary" 24px, qatorlar 20px (`<dl>`): Subtotal, Discount (-20%) qizil va faqat chegirmada, Delivery Fee, chiziq, Total 24px.
- PromoForm (shu papkada): `Input` + `tag.svg`, Apply (119px). Xato maydon ostida; qo'llangan kod va Remove tugmasi ko'rinadi.

- Props. CartItem: `product`, `color` (slug), `size`, `quantity`, `onQuantityChange(quantity)`, `onRemove()`; narx bitta dona uchun. PromoForm: `appliedCode: string | null`, `error: string | null`, `onApply(code)`, `onRemove()`; maydon yorlig'i "Promo code", placeholder "Add promo code", olib tashlash tugmasi `aria-label="Remove promo code"`, xato maydonga `aria-describedby` bilan bog'langan.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
