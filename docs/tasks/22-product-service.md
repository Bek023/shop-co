# 22. Mahsulot servisi

**Bosqich:** 1. Ma'lumotlar
**Yarat:** `src/services/productService.ts`, `src/hooks/useAsync.ts`
**O'zgartir:** yo'q
**Test:** `src/services/productService.test.ts` (tayyor bo'ladi, tegma)

- Hammasi `Promise` qaytaradi, 150 ms sun'iy kechikish bilan: `getProducts()`, `getProduct(id)` (topilmasa `null`), `getNewArrivals(limit)`, `getTopSelling(limit)`, `getRelatedProducts(id, limit)` (bir xil uslub, o'zi kirmaydi), `getReviews(productId)` (yangi sanadan), `getFeaturedReviews(limit)` (bahosi 4.5 dan yuqori).
- `useAsync<T>(load: () => Promise<T>, deps)`: `{ data, error, loading }`. Unmount yoki yangi so'rovdan keyin eski javob e'tiborsiz. Komponentlar `src/data` ni to'g'ridan-to'g'ri import qilmaydi.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
