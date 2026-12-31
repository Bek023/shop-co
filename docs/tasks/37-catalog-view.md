# 37. CatalogView

**Bosqich:** 5. Category va qidiruv
**Yarat:** `src/features/catalog/CatalogView/`
**O'zgartir:** yo'q
**Test:** `src/features/catalog/CatalogView/CatalogView.test.tsx` (tayyor bo'ladi, tegma)

Props: `title`, `products`, `loading`, `query`, `onQueryChange`, `emptyState`. Category va Search uchun umumiy.

- Desktop: chapda `FilterPanel`, 20px, o'ngda sarlavha (32px `--font-bold`), "Showing 1-9 of 40 Products", "Sort by:" `Select variant="text"` (Most Popular, Price: Low to High, Price: High to Low, Rating), `ProductGrid columns={3}`, chiziq, `Pagination`.
- 1023px va pastda panel yo'q: filtr tugmasi (32px doira, bosish maydoni 44px) `Drawer side="bottom"` ochadi; Apply uni yopadi.
- Sahifa almashganda ro'yxat boshiga qaytadi. Filtr va saralash `page` ni 1 qiladi. Natijalar soni `role="status"`.

- `products` hamma mahsulotlar: `CatalogView` ularni `filterProducts`, `sortProducts`, `paginate` bilan o'zi tayyorlaydi.
- Aniq matnlar: sarlavha `<h1>`; `Showing 1-9 of 40 Products`, bo'sh natijada `Showing 0 Products`, yuklanayotganda `Loading products`; `Select` yorlig'i "Sort by"; filtr tugmasi `aria-label="Open filters"`; `Drawer` sarlavhasi "Filters", ichida `FilterPanel showHeader={false}`.
- Yuklanayotganda 9 ta skeleton (`skeletonCount={9}`), bo'sh natijada to'r o'rniga `emptyState`.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
