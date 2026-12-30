# 03. ProductCard

Avval 02-task tugagan bo'lishi kerak.

**Yarat:** `src/features/catalog/ProductCard/ProductCard.tsx`, `ProductCard.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (`src/data/products.ts` dagi 2 ta mahsulot, har biri 295px kenglikda)
**Test:** `src/features/catalog/ProductCard/ProductCard.test.tsx` (tayyor, tegma)

## Props
`product: Product` (`src/types/product.ts`)

## Tarkib
Butun karta bitta `<Link>` (`react-router`), manzil: `/product/{id}`. Ichida tartib bilan:
1. Rasm: `images[0]`, `alt` mahsulot nomi, `loading="lazy"`, `width={295}`, `height={298}`
2. Nom: `<h3>`
3. `Rating` (tayyor komponent)
4. Narx qatori: joriy narx, eski narx `<del>` ichida, `DiscountBadge` (tayyor komponent)

Eski narx va belgi faqat chegirma bo'lsa chiqadi. `src/utils/price.ts` dagi `formatPrice` va
`getDiscountPercent` ni ishlat, foizni o'zing hisoblama.

## Ko'rinish (Figma)
- Karta ota-elementning to'liq enini egallaydi
- Rasm qutisi: nisbat 295 / 298, fon `--color-image-bg`, radius `--radius-card`, `overflow: hidden`; rasm `object-fit: cover`
- Rasm va nom orasi: desktop 16px, mobil 10px
- Nom, reyting, narx orasi: desktop 8px, mobil 4px
- Nom: `--font-bold`, desktop 20px, mobil 16px
- Narx: `--font-bold`, desktop 24px, mobil 20px; oraliq desktop 10px, mobil 5px
- Eski narx: `--color-text-muted`, ustidan chizilgan
- Hover: faqat rasm scale(1.04), 200ms

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run ProductCard` xatosiz o'tsa.
