# SHOP.CO: loyiha qoidalari

React + TypeScript + Vite. Backend yo'q, ma'lumotlar `src/data` ichida.

## Qat'iy cheklovlar
- Yangi paket o'rnatma. `package.json` ga tegma.
- UI, CSS, ikonka va animatsiya kutubxonalari taqiqlangan (Tailwind ham).
- Stil faqat CSS Modules'da. Rang, shrift, radius faqat `src/styles/tokens.css` dagi o'zgaruvchilardan.
- `any` va `@ts-ignore` ishlatma.
- `*.test.tsx` fayllarini o'zgartirma. Test yiqilsa, kodni tuzat.
- Faqat taskda ko'rsatilgan fayllarga teg.
- Saytdagi matnlar ingliz tilida. Kodga izoh yozma.

## Komponent tuzilishi
`Nom/Nom.tsx`, `Nom/Nom.module.css`, `Nom/Nom.test.tsx` yonma-yon.
Named export, props uchun `interface`. Namuna: `src/components/ui/DiscountBadge/`.

## Responsive
Asosiy stil desktop uchun, mobil: `@media (max-width: 767px)`.

## Tekshirish
- `npm run build`
- `npm run lint`
- `npx vitest run <KomponentNomi>`

Hali yozilmagan komponentlarning testlari yiqiladi, bu normal.
