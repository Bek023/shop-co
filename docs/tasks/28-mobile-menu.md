# 28. Header, mobil

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/MobileMenu/`
**O'zgartir:** `Header`
**Test:** `src/components/layout/MobileMenu/MobileMenu.test.tsx` (tayyor bo'ladi, tegma)

- 1023px va pastda: burger, logo (25px), o'ngda qidiruv, savat, profil. Desktop menyu va qidiruv yashirin.
- Burger `Drawer` (`side="left"`) ochadi: Shop bo'limi va havolalar, har biri kamida 44px. Havola bosilsa yopiladi.
- Qidiruv ikonkasi header ostida `SearchForm` ni ochadi va focus maydonga o'tadi; `aria-expanded`.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
