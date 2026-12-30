# 16. RangeSlider

**Yarat:** `src/components/ui/RangeSlider/RangeSlider.tsx`, `RangeSlider.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (RangeSlider bo'limi: $50 - $200, min 0, max 250, eni 247px, `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/RangeSlider/RangeSlider.test.tsx` (tayyor, tegma)

**Props:** `label: string`, `min: number`, `max: number`, `step?: number` (default 1), `value: [number, number]`, `onChange: (value: [number, number]) => void`, `formatValue?: (value: number) => string` (default `String`).

## Mantiq
1. `<div role="group" aria-label={label}>` ichida ustma-ust ikkita haqiqiy `<input type="range">`: `aria-label` `Minimum` va `Maximum`, `aria-valuetext={formatValue(...)}`. Klaviatura native ishlaydi.
2. Ikkala input'da `min` va `max` bir xil (butun oraliq). Tutqichlar bir-biridan o'tmaydi: minimum uchun `Math.min(yangi, value[1])`, maksimum uchun `Math.max(yangi, value[0])`.
3. Tanlangan oraliq va qiymat yozuvlari joyi foizda hisoblanadi: `((v - min) / (max - min)) * 100`. Joylashuv uchun inline `style` mumkin.
4. Tutqich eni 20px, shuning uchun yozuv va oraliq tutqich markaziga tushishi uchun: `calc(P% + (10 - P * 0.2) * 1px)` ko'rinishida hisobla.
5. Ikkala tutqich `max` da ustma-ust tushsa, minimumni qaytarib bo'lishi kerak: `value[0]` oraliqning yarmidan katta bo'lsa, minimum input'ning `zIndex` i yuqori.

## Ko'rinish (Figma)
- Yo'l: balandlik 6px, `--color-gray`, radius `--radius-pill`; tanlangan qism qora
- Tutqich: 20px qora doira. `::-webkit-slider-thumb` va `::-moz-range-thumb` alohida qoidalarda, ikkalasida bir xil
- Input'lar: `appearance: none`, fon shaffof, `pointer-events: none`, faqat tutqichda `pointer-events: auto`
- Focus: `:focus-visible` da tutqichda 2px qora outline, offset 2px; input'ning o'zida outline yo'q
- Qiymat yozuvlari yo'l ostida, 14px, `--font-medium`, tutqich markazi ostida, `aria-hidden="true"`

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run RangeSlider` xatosiz o'tsa.
