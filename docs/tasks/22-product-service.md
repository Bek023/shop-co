# 22. Mahsulot servisi

**Bosqich:** 1. Ma'lumotlar
**Yarat:** `src/services/productService.ts`, `src/hooks/useAsync.ts`
**O'zgartir:** yo'q
**Test:** `src/services/productService.test.ts`, `src/hooks/useAsync.test.ts` (tayyor bo'ladi, tegma)

- Hammasi `Promise` qaytaradi, 150 ms sun'iy kechikish bilan: `getProducts()`, `getProduct(id)` (topilmasa `null`), `getNewArrivals(limit)`, `getTopSelling(limit)`, `getRelatedProducts(id, limit)` (bir xil uslub, o'zi kirmaydi; `id` topilmasa bo'sh ro'yxat), `getReviews(productId)` (yangi sanadan), `getFeaturedReviews(limit)` (bahosi 4.5 va undan yuqori, mualliflari takrorlanmaydi).
- `useAsync<T>(load: () => Promise<T>, key: string)`: `{ data: T | null, error: Error | null, loading: boolean }`. Faqat `key` o'zgarganda qayta yuklanadi (`load` har renderda yangi funksiya bo'lishi mumkin, oxirgisini ref'da saqla, ref'ni effekt ichida yangila). Holatda javob qaysi `key` niki ekanini ham saqla: `key` mos kelmasa `loading: true`, `data: null`, `error: null` (effekt ichida sinxron `setState` chaqirma). Unmount yoki yangi so'rovdan keyin eski javob e'tiborsiz. Komponentlar `src/data` ni to'g'ridan-to'g'ri import qilmaydi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
