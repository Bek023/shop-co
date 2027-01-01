# 29. Breadcrumbs

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/Breadcrumbs/`
**O'zgartir:** yo'q
**Test:** `src/components/layout/Breadcrumbs/Breadcrumbs.test.tsx` (tayyor bo'ladi, tegma)

Props: `items: { label: string; to?: string }[]`. `<nav aria-label="Breadcrumb">` + `<ol>`; oxirgisi havola emas, `aria-current="page"`. 16px (mobil 14px), `--color-text-secondary`, oxirgisi qora; orasida 90 gradus burilgan `chevron-down.svg`.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
