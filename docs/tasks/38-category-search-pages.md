# 38. CategoryPage va SearchPage

**Bosqich:** 5. Category va qidiruv
**Yarat:** `src/pages/CategoryPage/`, `src/pages/SearchPage/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/CategoryPage/CategoryPage.test.tsx`, `src/pages/SearchPage/SearchPage.test.tsx` (tayyor bo'ladi, tegma)

- Holat faqat manzil satrida (`useSearchParams` + `catalogQuery`). Noma'lum uslub 404. Sarlavha: uslub nomi, `sale` da On Sale, `new` da New Arrivals, aks holda All Products. Breadcrumbs.
- Bo'sh natija: `EmptyState` + Clear filters.
- Search: sarlavha `Results for "shirt"`, soni; 2 belgidan qisqa so'zda izoh; bo'sh natijada "Nothing found" va katalog havolasi. Filtr o'zgarganda `q` saqlanadi.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
