# 30. NewsletterBanner va Footer

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/NewsletterBanner/`, `src/components/layout/Footer/`
**O'zgartir:** `src/components/layout/Layout/`
**Test:** `src/components/layout/NewsletterBanner/NewsletterBanner.test.tsx` (tayyor bo'ladi, tegma)

- Newsletter: qora blok, radius 20px, konteyner enida, 180px, padding `36px 64px`; sarlavha "STAY UPTO DATE ABOUT OUR LATEST OFFERS" (`--font-heading`, 40px, eni 551px). O'ngda 349px ustun: `Input tone="white"` + `mail.svg`, oq `Subscribe to Newsletter` tugmasi, oraliq 14px. Mobil: ustma-ust, sarlavha 32px, padding `32px 24px`.
- Yarmi `--color-gray` fonli footer ustiga chiqadi. Email noto'g'ri bo'lsa maydon ostida matn, to'g'ri bo'lsa muvaffaqiyat xabari (`role="status"`) va maydon tozalanadi.
- Aniq matnlar: maydon `aria-label="Email address"`, `placeholder="Enter your email address"`; xato "Enter a valid email address" (`aria-describedby` bilan bog'langan, `aria-invalid`), xatoda matn maydonda qoladi; muvaffaqiyat "Thank you for subscribing!". Email chetidagi bo'shliqlar olib tashlanadi, `ann@example` noto'g'ri hisoblanadi, `<form noValidate>`.
- Footer: logo, tavsif "We have clothes that suits your style and which you're proud to wear. From women to men.", ijtimoiy tarmoqlar (`src/assets/icons/social/`), 4 ustun: COMPANY (About, Features, Works, Career), HELP (Customer Support, Delivery Details, Terms & Conditions, Privacy Policy), FAQ (Account, Manage Deliveries, Orders, Payments), RESOURCES (Free eBooks, Development Tutorial, How to - Blog, Youtube Playlist). Sarlavha 16px, harf oralig'i 3px; havolalar 16px, `--color-text-secondary`. Pastda chiziq, "Shop.co © 2000-2023, All Rights Reserved" va to'lov belgilari (`src/assets/images/payments.webp`).
- Mobil: ustunlar 2 tadan, pastki qism markazda. Manzili yo'q havolalar `/` ga olib boradi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
