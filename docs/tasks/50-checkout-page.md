# 50. CheckoutPage

**Bosqich:** 9. Checkout va tasdiq
**Yarat:** `src/pages/CheckoutPage/`, `src/features/checkout/CheckoutForm/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/CheckoutPage/CheckoutPage.test.tsx` (tayyor bo'ladi, tegma)

- Savat bo'sh bo'lsa `/cart` ga (buyurtma yaratilgandan keyingi o'tishda emas). Ustunlar Cart kabi.
- Contact: First name, Last name, Phone, Email. Address: Country, City, Street and house, Postal code. Payment (`RadioGroup`): Card, Cash on delivery; Card'da raqam, muddat, CVC. Kirgan foydalanuvchida ism va email to'ldirilgan. Hammasi majburiy, `useForm`.
- O'ngda mahsulotlarning qisqa ro'yxati va `OrderSummary`, promo o'zgartirilmaydi. Place Order jo'natishda `disabled`.
- Muvaffaqiyat: savat va promo tozalanadi, `/order/{raqam}` ga `replace`. Karta ma'lumotlari hech qayerga yozilmaydi.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
