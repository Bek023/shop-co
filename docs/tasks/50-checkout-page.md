# 50. CheckoutPage

**Bosqich:** 9. Checkout va tasdiq
**Yarat:** `src/pages/CheckoutPage/`, `src/features/checkout/CheckoutForm/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/CheckoutPage/CheckoutPage.test.tsx` (tayyor bo'ladi, tegma)

- Savat bo'sh bo'lsa `/cart` ga (buyurtma yaratilgandan keyingi o'tishda emas). Ustunlar Cart kabi.
- Contact: First name, Last name, Phone, Email. Address: Country, City, Street and house, Postal code. Payment (`RadioGroup`): Card, Cash on delivery; Card'da raqam, muddat, CVC. Kirgan foydalanuvchida ism va email to'ldirilgan. Hammasi majburiy, `useForm`.
- O'ngda mahsulotlarning qisqa ro'yxati va `OrderSummary`, promo o'zgartirilmaydi. Place Order jo'natishda `disabled`.
- Muvaffaqiyat: savat va promo tozalanadi, `/order/{raqam}` ga `replace`. Karta ma'lumotlari hech qayerga yozilmaydi.

- Aniq matnlar: h1 "CHECKOUT", ro'yxat nomi "Order items", karta maydonlari "Card number", "Expiry date", "CVC" (`cc-number`, `cc-exp`, `cc-csc`), standart to'lov Card. Saqlash xatosi `role="alert"`: "We could not place your order. Please try again.", savat saqlanib qoladi.
- Foydalanuvchining ismi "First name" ga yoziladi (ism bitta maydon). Buyurtmadan keyin `refresh()` chaqiriladi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
