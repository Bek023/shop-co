# 27. Header, desktop

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/Header/`, `src/components/layout/CartBadge/`, `src/features/search/SearchForm/`
**O'zgartir:** `src/components/layout/Layout/`
**Test:** `src/components/layout/Header/Header.test.tsx` (tayyor bo'ladi, tegma)

- Konteyner 1240px, ustdan va pastdan 24px, balandlik 48px, pastda 1px chiziq. Logo SHOP.CO (`--font-heading`, 32px), keyin 40px, menyu (16px, oraliq 24px), qidiruv (qolgan enini egallaydi), ikonkalar (24px, oraliq 14px, bosish maydoni 44px).
- Shop: `<nav aria-label="Main">` ichida `<button>`, ochiladigan havolalar ro'yxati (Casual, Formal, Party, Gym, All products). `aria-expanded`, Escape (focus tugmaga qaytadi), tashqariga bosish va havola tanlash yopadi. On Sale `/category/all?sale=1`, New Arrivals `/category/all?new=1`, Brands `/#brands`.
- `SearchForm`: `Input` (`type="search"`, `aria-label` va `placeholder`: "Search for products") + `search-muted.svg`, `role="search"`; chetidagi bo'shliqlar olib tashlanadi, 2 belgidan kam bo'lsa jo'natmaydi; `/search?q=...`; `/search` sahifasida maydon `q` bilan to'ladi.
- Savat: `/cart`, `CartBadge` 0 da yashirin, `aria-label="Cart, 3 items"` (bitta bo'lsa `Cart, 1 item`). Profil havolasi: kirmagan `/login` (`aria-label="Log in"`), kirgan `/profile` (`aria-label="Profile"`).

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
