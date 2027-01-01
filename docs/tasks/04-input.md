# 04. Input

**Yarat:** `src/components/ui/Input/Input.tsx`, `Input.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Input bo'limi: oddiy, `tone="white"`, `invalid`, `disabled`; har biri `aria-label` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Input/Input.test.tsx` (tayyor, tegma)

**Props:** `InputHTMLAttributes<HTMLInputElement>` ni kengaytiradi. `InputProps` interface'ini export qil. Qo'shimcha:
- `leftIcon?: ReactNode`: maydondan oldin, `aria-hidden="true"` bo'lgan `<span>` ichida
- `rightElement?: ReactNode`: maydondan keyin (tugma bo'lishi mumkin, `aria-hidden` qo'yma)
- `invalid?: boolean`, default `false`: `true` bo'lsa `<input>` da `aria-invalid="true"`, aks holda atribut yo'q
- `tone?: 'gray' | 'white'`, default `'gray'`

Tashqi `<div>` klasslari: `input`, tone nomi, xatoda `invalid`, o'chirilganda `disabled`, va tashqaridan kelgan `className`. Qolgan native propslar `<input>` ga uzatiladi.

## Ko'rinish
- Tashqi div: flex, markazda, oraliq 12px, balandlik 48px, yon padding 16px, radius `--radius-pill`, eni 100%
- gray: `--color-gray`; white: `--color-white`
- `<input>`: flex 1, `min-width: 0`, chegarasiz, foni shaffof, 16px, placeholder `--color-text-muted`
- Focus: `<input>` ning o'zida outline yo'q, uning o'rniga tashqi div'da `:focus-within` da 2px qora outline, offset 2px. Lekin focus `rightElement` ichidagi tugmada bo'lsa ham shu ko'rinishi maqbul
- invalid: 1px `--color-discount` chegara. disabled: opacity 0.4, `cursor: not-allowed`

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run ui/Input/` xatosiz o'tsa.
