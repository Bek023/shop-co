# 54. Accessibility va klaviatura

**Bosqich:** 10. Yakunlash
**Yarat:** `src/hooks/usePageTitle.ts`
**O'zgartir:** `src/pages/`, `src/components/layout/ScrollToTop.tsx`, `src/components/ui/EmptyState/EmptyState.tsx`
**Test:** `src/App.a11y.test.tsx` (tayyor bo'ladi, tegma)

Butun sayt klaviatura bilan ishlaydi; har sahifada bitta `<h1>`, `document.title`; sahifa almashganda focus `<main>` ga; konsolda xato yo'q. Aniq ro'yxatni Claude beradi.

- `usePageTitle(title: string | null)`: `null` bo'lsa tegmaydi, bo'sh satr bo'lsa "SHOP.CO", aks holda "{title} | SHOP.CO".
- `ScrollToTop`: manzil yoki qidiruv so'zi (`q`) o'zgarganda focus `<main>` ga o'tadi, birinchi ochilishda va filtr o'zgarganda o'tmaydi.
- 404 sahifasida sarlavha `<h1>` (`EmptyState` da `headingLevel`, standart 2).

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` xatosiz o'tsa.
