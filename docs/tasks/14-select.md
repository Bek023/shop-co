# 14. Select

**Yarat:** `src/components/ui/Select/Select.tsx`, `Select.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Select bo'limi: `pill`: Latest, Oldest; `text`: Most Popular, Price: Low to High, Price: High to Low, Rating; `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Select/Select.test.tsx` (tayyor, tegma)

**Props:** `label: string`, `options: SelectOption[]`, `value: string`, `onChange: (value: string) => void`, `variant?: 'pill' | 'text'` (default `'pill'`). `SelectOption` interface'ini export qil: `value: string`, `label: string`.

## Mantiq
Focus doim tugmada qoladi, ro'yxatda faqat `aria-activedescendant` ko'chadi.
1. Tugma: `<button type="button" role="combobox">`, `aria-label={label}`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`, ochiqda `aria-activedescendant`. Ichida tanlangan variant matni va `chevron-down.svg` (`alt=""`).
2. Ochiqda `<ul role="listbox" aria-label={label}>`, `<li role="option" aria-selected>`. Yopiqda ro'yxat DOM'da yo'q.
3. Yopiqda ArrowDown, ArrowUp, Enter, Space ochadi va tanlangan variantni faol qiladi.
4. Ochiqda: ArrowDown, ArrowUp faol variantni ko'chiradi (chetda to'xtaydi), Home, End; Enter yoki Space tanlaydi va yopadi; Escape o'zgartirmasdan yopadi; Tab yopadi (`preventDefault` yo'q). Boshqa tugmalarda `preventDefault` chaqir.
5. Variant bosilsa tanlanadi va yopiladi. Tashqariga bosilsa yopiladi (`document` da `pointerdown`, effekt tozalansin).
6. Tanlangan variantning o'zi qayta tanlansa `onChange` chaqirilmaydi.

## Ko'rinish (Figma)
- pill: balandlik 48px, yon padding 20px, `--color-gray`, radius `--radius-pill`, 16px, `--font-medium`, matn va ikonka orasi 12px
- text: fonsiz, paddingsiz, balandlik 44px, 16px, `--font-medium`, oraliq 4px
- Ro'yxat: tugma ostida 8px, absolute, o'ng chetga tekis, `z-index: 10`, `min-width: 100%`, oq fon, 1px `--color-border`, radius `--radius-card`, padding 8px
- Variant: padding `10px 16px`, radius `--radius-small`, bir qatorda; faol: `--color-gray` fon; tanlangan: `--font-medium`

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Select.test` xatosiz o'tsa.
