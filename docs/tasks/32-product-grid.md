# 32. ProductGrid

**Bosqich:** 5. Category va qidiruv
**Yarat:** `src/features/catalog/ProductGrid/`, `src/features/catalog/ProductCardSkeleton/`
**O'zgartir:** yo'q
**Test:** `src/features/catalog/ProductGrid/ProductGrid.test.tsx` (tayyor bo'ladi, tegma)

Props: `products: Product[]`, `columns?: 3 | 4` (default 4), `scrollOnMobile?: boolean`, `loading?: boolean`, `skeletonCount?: number`. `<ul>`/`<li>`, oraliq 20px. 1023px va pastda 3 ustun, 767px va pastda 2 ustun (oraliq 14px, qatorlar orasi 24px). `scrollOnMobile`: mobilda gorizontal aylanadi, karta 198px, oraliq 16px, `scroll-snap`. `loading`: kartalar o'lchamidagi skelet, `aria-busy`, sakrash bo'lmaydi. `skeletonCount` berilmasa, `columns` ga teng.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
