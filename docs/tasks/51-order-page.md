# 51. OrderPage

**Bosqich:** 9. Checkout va tasdiq
**Yarat:** `src/pages/OrderPage/`
**O'zgartir:** `src/App.tsx`, `src/pages/PlaceholderPage/` (o'chiriladi, boshqa kerak emas)
**Test:** `src/pages/OrderPage/OrderPage.test.tsx` (tayyor bo'ladi, tegma)

"Thank you for your order", raqam, sana, mahsulotlar, manzil, to'lov usuli, `OrderSummary`, Continue Shopping (`/`). Noma'lum raqam 404. Tizimga kirgan foydalanuvchiga tegishli buyurtma boshqa foydalanuvchiga 404.

- Aniq matnlar: h1 "Thank you for your order", "Order number", "Date", "Delivery address", "Contact", "Payment method" ("Card" yoki "Cash on delivery"), ro'yxat nomi "Order items", "Continue Shopping". Sana profil sahifasidagi kabi.
- `userId` bor buyurtma faqat o'sha foydalanuvchiga ko'rinadi, kirmagan odamga ham 404. Mehmon buyurtmasi raqamni bilgan har kimga ochiq.
- Yuklanayotganda `role="status"`, xatoda `role="alert"` va "Try again".

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
