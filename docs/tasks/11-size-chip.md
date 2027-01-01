# 11. SizeChip

**Yarat:** `src/components/ui/SizeChip/SizeChip.tsx`, `SizeChip.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (SizeChip bo'limi: `md`: Small, Medium, Large, X-Large; `sm`: XX-Small, Large; `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/SizeChip/SizeChip.test.tsx` (tayyor, tegma)

**Props:** `label: string`, `selected: boolean`, `onSelect: () => void`, `size?: 'sm' | 'md'` (default `'md'`).

`<button type="button" aria-pressed={selected}>`. Klasslar: `chip`, `sm` yoki `md`, tanlanganda `selected`.

## Ko'rinish (Figma)
- Radius `--radius-pill`, fon `--color-gray`, matn `--color-text-secondary`, bir qatorda
- sm (filtr): balandlik 39px, yon padding 20px, 14px
- md (mahsulot sahifasi): balandlik 46px, yon padding 24px, 16px; mobilda balandlik 39px, yon padding 20px, 14px
- selected: qora fon, oq matn, `--font-medium`
- Bosish maydoni mobilda 44px: `::after` bilan vertikal kengaytir (`inset: -3px 0`)

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run SizeChip` xatosiz o'tsa.
