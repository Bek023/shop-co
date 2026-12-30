# 09. QuantityStepper

**Yarat:** `src/components/ui/QuantityStepper/QuantityStepper.tsx`, `QuantityStepper.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (QuantityStepper bo'limi: `md` va `sm`, `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/QuantityStepper/QuantityStepper.test.tsx` (tayyor, tegma)

**Props:** `value: number`, `onChange: (value: number) => void`, `min?: number` (default 1), `max?: number` (default 99), `size?: 'sm' | 'md'` (default `'md'`).

## Mantiq
1. `<div role="group" aria-label="Quantity">`: tugma, son, tugma.
2. Tugmalar `aria-label`: `Decrease quantity`, `Increase quantity`. Ikonkalar `minus.svg`, `plus.svg`, `alt=""`.
3. `value <= min` bo'lsa kamaytirish, `value >= max` bo'lsa oshirish tugmasi `disabled`.
4. Son: `<span aria-live="polite">`.

## Ko'rinish (Figma)
- Fon `--color-gray`, radius `--radius-pill`, son markazda, `--font-medium`
- md: 170 x 52px, ikonka 24px, son 16px; mobilda 110 x 44px, ikonka 20px, son 14px
- sm: 126 x 44px, ikonka 20px, son 14px; mobilda 105 x 44px
- Har tugma balandligi to'liq, eni 44px (mobilda 36px); o'chganda ikonka opacity 0.4
- Tugmada `border-radius: var(--radius-pill)`

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run QuantityStepper` xatosiz o'tsa.
