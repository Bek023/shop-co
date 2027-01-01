# Backend rejasi

Bitta Node jarayoni: `/api` so'rovlariga javob beradi va `dist` ni tarqatadi. Yangi paket yo'q: `node:http`, `node:sqlite`, `node:crypto`. TypeScript to'g'ridan-to'g'ri ishlaydi: `node server/index.ts`.

## Tuzilma

| Fayl | Vazifasi |
|---|---|
| `server/index.ts` | Ishga tushirish: `PORT` (3001), `SHOPCO_DB` (`server/data/shopco.db`), `NODE_ENV` |
| `server/http.ts` | `node:http` va `Request`/`Response` orasidagi ko'prik |
| `server/app.ts` | `createApp({ db, now, secure })`: `handle(request, ip)` qaytaradi |
| `server/db.ts` | Bazani ochish va jadvallar |
| `server/routes/*.ts` | Yo'llar: mahsulot, auth, buyurtma |

## API

| Yo'l | Javob |
|---|---|
| `GET /api/health` | `{ ok: true }` |
| `GET /api/products?isNew=1&isTopSelling=1&relatedTo=id&limit=4` | `Product[]`, rasmlar kalit ko'rinishida |
| `GET /api/products/:id` | `Product` yoki 404 |
| `GET /api/products/:id/reviews` | `Review[]`, yangisidan |
| `GET /api/reviews/featured?limit=9` | `Review[]` |
| `POST /api/auth/register`, `/login`, `/logout`; `GET /api/auth/me` | `{ user }` |
| `POST /api/orders` | 201 `Order` |
| `GET /api/orders` | kirgan foydalanuvchining buyurtmalari |
| `GET /api/orders/:number` | `Order` yoki 404 |

Xato har doim `{ error: "kod" }`.

## Qoidalar

- Narx, chegirma va jami summani server bazadan hisoblaydi, brauzer yuborganiga ishonmaydi. Summa mos kelmasa yoki promo yaroqsiz bo'lsa 409.
- Buyurtma va shaxsiy promo kodni ishlatish bitta tranzaksiyada.
- Parol: `scrypt` va tasodifiy salt. Sessiya: tasodifiy token, bazada faqat xeshi, cookie `HttpOnly; SameSite=Lax`, productionda `Secure`.
- Mehmon buyurtmasini faqat uni bergan brauzer ko'radi (`shopco_guest` cookie). Raqamni bilishning o'zi yetmaydi.
- Karta ma'lumotlari serverga yuborilmaydi.
- Savat `localStorage` da qoladi (TZ 8.1).
- Qamrovdan tashqari: admin panel, email, parolni tiklash, haqiqiy to'lov.

## Holat

| Task | Holat |
|---|---|
| 56. Server asosi va baza | tayyor |
| 57. Mahsulot va sharhlar API | keyingisi |
| 58-63 | boshlanmagan |

`server/index.ts` va `server/routes/` hali yo'q, shuning uchun `node server/index.ts` hozircha ishlamaydi.

## Keyingi tasklar uchun eslatmalar

- **57:** `src/data/products.ts` `.webp` import qiladi, Node uni ocha olmaydi. Boshlang'ich ma'lumot skript bilan JSON qilinadi, rasm o'rniga fayl nomi yoziladi. Qwen'ga qo'lda ko'chirtirmang.
- **58:** `scrypt` asinxron chaqiriladi. Login va register so'rovlari soni cheklanadi.
- **59:** foydalanuvchi sessiyadan olinadi, so'rovdan emas. `node:sqlite` da `transaction()` yo'q: `BEGIN IMMEDIATE`, `COMMIT`, `ROLLBACK`. Shaxsiy promo `UPDATE ... WHERE promo_used = 0` bilan olinadi va `changes` tekshiriladi.
- **60:** `vite.config.ts` ga `/api` proksi qo'shiladi, `vite preview` da ham ishlashini tekshirish kerak. Testlarda `fetch` o'rniga `createApp` va `:memory:` baza ulanadi: `node:sqlite` Vitest'da ishlashi sinab ko'rilgan.
- **61:** sessiya sahifa chizilishidan oldin yuklanadi, aks holda kirgan odam `/profile` ni yangilaganda login sahifasiga tushib qoladi. Hozir ro'yxatdan o'tishdagi har qanday xato "email band" deb ko'rsatiladi, tarmoq xatosi uchun alohida matn kerak.
- **63:** `dist` ni tarqatish, server qayta ishga tushganda ma'lumot saqlanishi, ikkinchi brauzer mehmon buyurtmasini ocha olmasligi, Lighthouse.
