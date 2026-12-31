# 36. FilterPanel

**Bosqich:** 5. Category va qidiruv
**Yarat:** `src/features/catalog/FilterPanel/`, `src/data/colors.ts`
**O'zgartir:** yo'q
**Test:** `src/features/catalog/FilterPanel/FilterPanel.test.tsx` (tayyor bo'ladi, tegma)

Props: `query: CatalogQuery`, `onApply(query)`, `showHeader?`. Ichida qoralama holat: o'zgarishlar faqat Apply Filter bosilganda beriladi va `page` 1 ga qaytadi. `query` tashqaridan o'zgarsa qoralama yangilanadi (`key` bilan).

- 295px, 1px chegara, radius 20px, padding `20px 24px`, bo'limlar orasida chiziq va 24px. Tartib: Filters + ikonka, tur ro'yxati (T-shirts, Shorts, Shirts, Hoodie, Jeans; bittasi, qayta bosilsa bekor), Price (`RangeSlider` 0–250), Colors (10 ta `ColorSwatch`, 5 ustun), Size (9 ta `SizeChip size="sm"`), Dress Style (Casual, Formal, Party, Gym; bir nechta), Apply Filter (to'liq en, 48px).
- Bo'limlar `Accordion`. Tur va uslub tugmalari `aria-pressed`, tanlangani qora va `--font-medium`.
- Narx chegarada tursa (0 yoki 250), `minPrice` yoki `maxPrice` berilmaydi (`undefined`). Rang nomlari tugmada katta harf bilan: Green, Red, Yellow, Orange, Cyan, Blue, Purple, Pink, White, Black; `query` ga kichik harfda yoziladi. Ranglar va o'lchamlar `role="group"` ichida, `aria-label`: "Colors" va "Size".

- `src/data/colors.ts`: 10 ta rang ro'yxati (`slug`, `name`, `hex`, `light`), mahsulot sahifasida ham ishlatiladi. Rang kodlari faqat shu faylda.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
