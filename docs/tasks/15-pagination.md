# 15. Pagination

**Yarat:** `src/components/ui/Pagination/Pagination.tsx`, `Pagination.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Pagination bo'limi: 10 sahifali, `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Pagination/Pagination.test.tsx` (tayyor, tegma)

**Yana yarat:** `src/utils/pagination.ts`, `getPageItems(page: number, totalPages: number): (number | 'ellipsis')[]`. Testi `src/utils/pagination.test.ts` (tayyor, tegma).

**Props:** `page: number`, `totalPages: number`, `onChange: (page: number) => void`.

## Mantiq
`getPageItems`:
- `totalPages <= 7`: hamma sahifa
- `page <= 3` yoki `page >= totalPages - 2`: `1, 2, 3, ellipsis, oxirgi 3 ta`
- aks holda: `1, ellipsis, page-1, page, page+1, ellipsis, totalPages`

Komponent:
1. `totalPages <= 1` bo'lsa `null`.
2. `<nav aria-label="Pagination">`: Previous, `<ul>` ichida sahifalar, Next.
3. Sahifa tugmasi: `aria-label="Page 3"`, joriysida `aria-current="page"`. Ellipsis: `<span aria-hidden="true">…</span>`.
4. Previous birinchi, Next oxirgi sahifada `disabled`. `aria-label`: `Previous page`, `Next page`. Ikonkalar `arrow-left.svg`, `arrow-right.svg`, `alt=""`.
5. Joriy sahifa bosilsa `onChange` chaqirilmaydi.

## Ko'rinish (Figma)
- Qator, chetlari bo'ylab yoyilgan (`space-between`), 14px, `--font-medium`
- Previous, Next: balandlik 36px, yon padding 14px, 1px `--color-border`, radius `--radius-small`, ikonka 20px, oraliq 8px; disabled: opacity 0.4
- Sahifa: 40 x 40px, radius `--radius-small`, `--color-text-secondary`, oraliq 2px; joriy: `--color-gray` fon, qora matn
- Mobil: Previous, Next matni yashirin, o'lchami 44 x 44px, padding 0; sahifa eni 34px, balandligi 44px, oraliq 0

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run agination` xatosiz o'tsa.
