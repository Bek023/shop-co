# 38. CategoryPage va SearchPage

**Bosqich:** 5. Category va qidiruv
**Yarat:** `src/pages/CategoryPage/`, `src/pages/SearchPage/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/CategoryPage/CategoryPage.test.tsx`, `src/pages/SearchPage/SearchPage.test.tsx` (tayyor bo'ladi, tegma)

- Holat faqat manzil satrida (`useSearchParams` + `catalogQuery`). Noma'lum uslub 404. Sarlavha: uslub nomi, `sale` da On Sale, `new` da New Arrivals, aks holda All Products. Breadcrumbs.
- Bo'sh natija: `EmptyState` + Clear filters.
- Search: sarlavha `Results for "shirt"`, soni; 2 belgidan qisqa so'zda izoh; bo'sh natijada "Nothing found" va katalog havolasi. Filtr o'zgarganda `q` saqlanadi.

- Aniq matnlar. Category bo'sh natija: "No products found", tugma "Clear filters" (tur, narx, rang, o'lcham va uslubni tozalaydi; `sale`, `new`, saralash qoladi). Search bo'sh natija: "Nothing found", havola "Browse all products" (`/category/all`). Qisqa so'z: sarlavha "Search", "Type at least 2 characters to search.", mahsulot ko'rsatilmaydi.
- Yuklash xatosi ikkala sahifada: `role="alert"`, "Something went wrong. Please try again." va "Try again" (HomePage'dagi kabi).

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
