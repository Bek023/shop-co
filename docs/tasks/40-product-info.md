# 40. ProductInfo

**Bosqich:** 6. Product Detail
**Yarat:** `src/features/product/ProductInfo/`, `src/store/toast/ToastProvider.tsx`, `src/store/toast/useToast.ts`
**O'zgartir:** `src/main.tsx`
**Test:** `src/features/product/ProductInfo/ProductInfo.test.tsx` (tayyor bo'ladi, tegma)

- Eni 590px. Nom `<h1>` (`--font-heading`, 40px, mobil 24px), Rating, narx 32px + eski narx + `DiscountBadge`, tavsif 16px/22px, chiziqlar orasida Select Colors (`ColorSwatch`), Choose Size (`SizeChip`), pastda `QuantityStepper` (170px) + Add to Cart (qolgan en, 52px).
- Birinchi rang va o'lcham tanlangan, miqdor 1. Add to Cart savatga qo'shadi va "Added to cart" toast chiqaradi. Tanlov guruhlari `role="group"` va yorliq bilan.
- `useToast().showToast(message, variant?)`: bir vaqtda bitta toast.

- Props: `product: Product`. Guruh yorliqlari "Select Colors" va "Choose Size". Savatga rang `slug` bilan yoziladi (`white`), nomi va kodi `src/data/colors.ts` dan.
- Bir xil xabar qayta chaqirilsa, toast vaqti boshidan boshlanadi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
