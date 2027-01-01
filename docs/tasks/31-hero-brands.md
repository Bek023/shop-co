# 31. Hero va BrandsStrip

**Bosqich:** 4. Homepage
**Yarat:** `src/features/home/Hero/`, `src/features/home/BrandsStrip/`
**O'zgartir:** yo'q

- Hero: fon `#f2f0f1` (tokenga `--color-hero-bg` tayyor), balandlik 663px. Chapda: `<h1>` "FIND CLOTHES THAT MATCHES YOUR STYLE" (`--font-heading`, 64px, qator 64px, eni 577px), tavsif (16px, eni 545px), Shop Now (210 x 52px, `/category/all`), 3 ko'rsatkich: 200+ International Brands, 2,000+ High-Quality Products, 30,000+ Happy Customers (40px `--font-bold`, izoh 16px, orada chiziq).
- O'ngda `hero.webp`; mobilda `hero-mobile.webp` matn ostida (`<picture>`), `fetchPriority="high"`, lazy emas. Mobil: sarlavha 36px/34px, tugma to'liq enda, ko'rsatkichlar 24px, 2 + 1.
- BrandsStrip: qora, 122px, `id="brands"`, 5 logo (`src/assets/images/brands/`, alt brend nomi), teng yoyilgan. Mobil: 3 + 2, markazda, padding 40px 16px.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` xatosiz o'tsa.
