# 18. EmptyState

**Yarat:** `src/components/ui/EmptyState/EmptyState.tsx`, `EmptyState.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (EmptyState bo'limi: Your cart is empty, `Button` bilan; `.row` ichida emas, to'g'ridan-to'g'ri `section` ichida (eni to'liq))
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/EmptyState/EmptyState.test.tsx` (tayyor, tegma)

Bo'sh savat, bo'sh natija va bo'sh buyurtmalar tarixi uchun.

**Props:** `title: string`, `message: string`, `action: ReactNode`.

`<section>` ichida `<h2>`, `<p>`, keyin `action`.

## Ko'rinish
- Ustun, markazda, matn markazda, padding `64px 16px`; mobilda `40px 16px`
- 1px `--color-border` chegara, radius `--radius-card`
- Sarlavha: 24px, `--font-bold`; mobilda 20px
- Matn: 16px, `--color-text-secondary`, `max-width: 400px`, sarlavhadan 8px pastda
- `action` matndan 24px pastda

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run EmptyState` xatosiz o'tsa.
