# 17. Drawer

**Yarat:** `src/components/ui/Drawer/Drawer.tsx`, `Drawer.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Drawer bo'limi: ikkita `Button`: Open menu (`left`), Open filters (`bottom`), `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Drawer/Drawer.test.tsx` (tayyor, tegma)

Mobil menyu va mobil filtr uchun oyna.

**Props:** `open: boolean`, `onClose: () => void`, `title: string`, `side?: 'left' | 'bottom'` (default `'left'`), `children: ReactNode`.

## Mantiq
1. `open` bo'lmasa hech narsa chizilmaydi. Ochiqda `createPortal` bilan `document.body` ga: fon `<div>` va `role="dialog"`, `aria-modal="true"`, `aria-labelledby` (sarlavha `<h2>`).
2. Sarlavha yonida yopish tugmasi: `aria-label="Close"`, `close.svg` (`alt=""`).
3. Escape, fon va yopish tugmasi `onClose` ni chaqiradi. Oyna ichini bosish yopmaydi.
4. Ochilganda focus oynaning o'ziga (`tabIndex={-1}`) o'tadi, yopilganda yoki unmount bo'lganda ochilishdan oldingi elementga qaytadi.
5. Tab va Shift+Tab focus'ni oyna ichida aylantiradi.
6. Ochiqligida `document.body.style.overflow = 'hidden'`, yopilganda avvalgi qiymat qaytadi.
7. `onClose` har renderda yangi funksiya bo'lsa ham focus effekti qayta ishlamasin: faqat `open` ga bog'liq bo'lsin (klaviatura hodisasini `onKeyDown` bilan oynada tut).

## Ko'rinish
- Fon: `position: fixed; inset: 0`, `--color-overlay`, `z-index: 100`
- Oyna: oq, padding `20px 16px`, ichi vertikal aylanadi, o'zida outline yo'q
- left: chapda, balandligi to'liq, eni `min(320px, 85vw)`
- bottom: pastda, eni to'liq, `max-height: 92dvh`, yuqori burchaklar `--radius-card`
- Sarlavha: 20px, `--font-bold`; yopish tugmasi 44px, ikonka 24px; sarlavha ostida 1px `--color-border` chiziq
- Kirish animatsiyasi 200ms (`@keyframes`, transform); `prefers-reduced-motion: reduce` da animatsiya yo'q

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Drawer` xatosiz o'tsa.
