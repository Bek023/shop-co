# 28. Header, mobil

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/MobileMenu/`
**O'zgartir:** `src/components/layout/Header/`, `src/features/search/SearchForm/`
**Test:** `src/components/layout/MobileMenu/MobileMenu.test.tsx` (tayyor bo'ladi, tegma)

- 1023px va pastda: burger, logo (25px), o'ngda qidiruv, savat, profil. Desktop menyu va qidiruv yashirin.
- Burger (`aria-label="Open menu"`) `Drawer` (`title="Menu"`, `side="left"`) ochadi: Shop bo'limi va havolalar, har biri kamida 44px. Havola bosilsa yopiladi.
- Qidiruv tugmasi (`aria-label="Search"`) header ostida `SearchForm` ni ochadi va focus maydonga o'tadi; `aria-expanded`. Yopiqda bu forma DOM'da yo'q; jo'natilgach yopiladi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
