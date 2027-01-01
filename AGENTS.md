# SHOP.CO: loyiha qoidalari

React + TypeScript + Vite. Backend: `server/`, Node'ning o'z modullari va SQLite, reja `docs/backend.md` da.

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

## Server
- Faqat `node:` modullari. Importda `.ts` kengaytmasi yoziladi, tiplar `import type` bilan.
- `enum`, `namespace` va konstruktorda `private x` kabi qisqartma ishlatma (Node tiplarni faqat o'chiradi).
- SQL qiymatlari faqat `?` orqali beriladi.

## Responsive
Asosiy stil desktop uchun, mobil: `@media (max-width: 767px)`.

## Tekshirish
- `npm run build`
- `npx tsc --noEmit -p server`
- `npm run lint`
- `npx vitest run <KomponentNomi>`

Hali yozilmagan komponentlarning testlari yiqiladi, bu normal.
