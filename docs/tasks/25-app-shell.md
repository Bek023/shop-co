# 25. Yo'llar va umumiy qobiq

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/Layout/`, `src/components/layout/ScrollToTop.tsx`, `src/pages/NotFoundPage/`, `src/pages/PlaceholderPage/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/App.test.tsx` (tayyor bo'ladi, tegma)

- Yo'llar: `/`, `/category/:style` (`all, casual, formal, party, gym`), `/product/:id`, `/search`, `/cart`, `/sign-up`, `/login`, `/profile`, `/checkout`, `/order/:number`, `/ui`, qolgani 404. Har sahifa `React.lazy` bilan, `Suspense` fallback `role="status"`.
- `Layout`: `Outlet` `<main>` ichida; oldida va keyinida keyingi tasklar uchun joy. "Skip to content" havolasi birinchi focus'da ko'rinadi.
- `UiPage` dagi `<main>` ni `<div>` ga almashtir (sahifada bitta `<main>`).
- Hali yo'q sahifalar `PlaceholderPage` ko'rsatadi. `ScrollToTop`: `pathname` o'zgarganda yuqoriga; `hash` bo'lsa o'sha elementga.
- `NotFoundPage`: `EmptyState`, bosh sahifaga havola.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
