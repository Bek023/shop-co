# 21. Katalog mantig'i

**Bosqich:** 5. Category va qidiruv
**Yarat:** `src/features/catalog/catalogQuery.ts`
**O'zgartir:** yo'q
**Test:** `src/features/catalog/catalogQuery.test.ts` (tayyor bo'ladi, tegma)

Sof funksiyalar, React'siz.

- `CatalogQuery`: `style?`, `type?`, `minPrice?`, `maxPrice?`, `colors: string[]`, `sizes: string[]`, `styles: DressStyle[]`, `sale: boolean`, `isNew: boolean`, `search: string`, `sort: 'popular'|'price-asc'|'price-desc'|'rating'`, `page: number`.
- `parseCatalogQuery(params: URLSearchParams): CatalogQuery` va `toSearchParams(query): URLSearchParams`. Parametrlar: `type, min, max, colors, sizes, styles` (vergul bilan), `sale=1, new=1, q, sort, page`. Default qiymatlar manzilga yozilmaydi. Noto'g'ri qiymat e'tiborsiz qoldiriladi (`page=abc` dan 1).
- `filterProducts(products, query)`: guruh ichida "yoki", guruhlar orasida "va". Qidiruv nom bo'yicha, harf kattaligi farqsiz, 2 belgidan qisqa bo'lsa natija bo'sh (faqat `search` bo'sh bo'lmaganda). `search` chetidagi bo'shliqlar olib tashlanadi.
- `style` manzil yo'lidan keladi: `parseCatalogQuery` uni qaytarmaydi, `toSearchParams` yozmaydi, `filterProducts` hisobga oladi. `minPrice` va `maxPrice` chegaralari kiradi. `sale`: `oldPrice > price`.
- `sortProducts(products, sort)`: popular = `reviewCount` kamayishi, teng bo'lsa reyting. Kirish massivini o'zgartirma.
- `paginate(items, page, perPage = 9)`: `{ items, page, totalPages, from, to, total }`; `page` chegaraga keltiriladi. Bo'sh ro'yxatda `page: 1, totalPages: 1, from: 0, to: 0, total: 0`.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
