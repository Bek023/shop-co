# 10. ColorSwatch

**Yarat:** `src/components/ui/ColorSwatch/ColorSwatch.tsx`, `ColorSwatch.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (ColorSwatch bo'limi: yashil `#00c12b`, ko'k `#063af5`, oq `#ffffff` (`light`), qora; bittasi tanlangan, `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/ColorSwatch/ColorSwatch.test.tsx` (tayyor, tegma)

**Props:** `color: string` (CSS rang), `label: string`, `selected: boolean`, `onSelect: () => void`, `light?: boolean` (default `false`, och rang).

## Mantiq
1. `<button type="button">`, `aria-label={label}`, `aria-pressed={selected}`, fon `style={{ backgroundColor: color }}` orqali (ma'lumotdan keladi, shuning uchun inline mumkin).
2. `selected` bo'lsa ichida `<img alt="">`: `light` da `check-dark.svg`, aks holda `check.svg`. Tanlanmaganda rasm yo'q.

## Ko'rinish (Figma)
- 37px doira (`border-radius: 50%`), 1px `--color-overlay` chegara, belgi 16px markazda
- Bosish maydoni 44px: `::after` bilan kengaytir (`position: absolute; inset: -4px`)

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run ColorSwatch` xatosiz o'tsa.
