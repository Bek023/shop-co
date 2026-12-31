# 25. Yo'llar va umumiy qobiq

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/Layout/`, `src/components/layout/ScrollToTop.tsx`, `src/pages/NotFoundPage/`, `src/pages/PlaceholderPage/`
**O'zgartir:** `src/App.tsx`, `src/pages/UiPage/UiPage.tsx`
**Test:** `src/App.test.tsx` (tayyor bo'ladi, tegma)

- Yo'llar: `/`, `/category/:style` (`all, casual, formal, party, gym`; boshqasi 404 sahifasini ko'rsatadi), `/product/:id`, `/search`, `/cart`, `/sign-up`, `/login`, `/profile`, `/checkout`, `/order/:number`, `/ui`, qolgani 404. Har sahifa `React.lazy` bilan, `Suspense` fallback `role="status"`.
- `Layout`: `Outlet` `<main id="main" tabIndex={-1}>` ichida, `Suspense` shu `<main>` ichida; oldida va keyinida keyingi tasklar uchun joy. "Skip to content" havolasi (`href="#main"`) birinchi focus'da ko'rinadi.
- `UiPage` dagi `<main>` ni `<div>` ga almashtir (sahifada bitta `<main>`).
- Hali yo'q sahifalar `PlaceholderPage` ko'rsatadi (`title` prop, `<h1>`, konteyner ichida). `ScrollToTop`: `pathname` o'zgarganda yuqoriga; `hash` bo'lsa o'sha elementga.
- `NotFoundPage`: `EmptyState` (`title` "Page not found"), `action`: "Go to homepage" nomli `Link` (`/`), `Button` ning outline ko'rinishida (o'z CSS'ida).
- Umumiy konteyner: `width: min(100% - 2 * var(--page-gutter), var(--container))`, `margin-inline: auto`.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
