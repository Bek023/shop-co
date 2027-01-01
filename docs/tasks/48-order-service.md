# 48. Buyurtma servisi

**Bosqich:** 9. Checkout va tasdiq
**Yarat:** `src/services/orderService.ts`, `src/types/order.ts`
**O'zgartir:** yo'q
**Test:** `src/services/orderService.test.ts` (tayyor bo'ladi, tegma)

- `Order`: `number, createdAt, userId?, lines (productId, name, color, size, quantity, price), contact, address, paymentMethod: 'card'|'cash', totals, status: 'processing'`.
- `createOrder(input)`: raqam `SC-` + 6 raqam, takrorlanmas; `shopco.orders` da saqlanadi; shaxsiy promo ishlatilgan deb belgilanadi. `getOrder(number)`, `getUserOrders(userId)` (yangisidan).
- Karta ma'lumotlari tipda ham, saqlashda ham umuman yo'q.

- `CreateOrderInput`: `Order` maydonlari `number`, `createdAt`, `status` siz, ustiga `promoCode: string | null`. `Order` da `discountPercent` ham bor. Contact: `firstName, lastName, phone, email`; address: `country, city, street, postalCode`. Uchala funksiya `Promise` qaytaradi (`getOrder` topilmasa `null`).
- Saqlanadigan obyekt maydonma-maydon yig'iladi (`...input` emas), shunda ortiqcha ma'lumot saqlanib qolmaydi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
