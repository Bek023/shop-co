# 19. Toast

**Yarat:** `src/components/ui/Toast/Toast.tsx`, `Toast.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Toast bo'limi: ikkita `Button`: Show success, Show error; bosilganda `Toast` chiqadi, `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Toast/Toast.test.tsx` (tayyor, tegma)

**Props:** `message: string`, `variant?: 'success' | 'error'` (default `'success'`), `onClose: () => void`, `duration?: number` (default 4000).

## Mantiq
1. `role="status"` (success) yoki `role="alert"` (error) bo'lgan `<div>`: matn va yopish tugmasi (`aria-label="Close"`).
2. `duration` ms o'tgach `onClose` bir marta chaqiriladi. Unmount'da taymer tozalanadi.
3. `onClose` har renderda yangi funksiya bo'lsa ham taymer qaytadan boshlanmasin: oxirgi `onClose` ni ref'da saqla (ref'ni effekt ichida yangila). `message` o'zgarsa taymer qaytadan boshlanadi.

## Ko'rinish
- `position: fixed`, pastda 24px, markazda, `z-index: 200`, `max-width: calc(100vw - 32px)`
- Radius `--radius-pill`, padding `6px 8px 6px 24px`, oq matn 16px, `--font-medium`, oraliq 12px
- success: qora fon; error: `--color-discount` fon
- Yopish tugmasi: 44px, matni `×` (20px, oq), focus'da 2px oq outline
- Kirish animatsiyasi 200ms, `prefers-reduced-motion: reduce` da yo'q

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Toast` xatosiz o'tsa.
