# 01. Button

**Yarat:** `src/components/ui/Button/Button.tsx`, `Button.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Button bo'limi: 3 variant, 3 o'lcham, disabled)
**Namuna:** `src/components/ui/DiscountBadge/`
**Test:** `src/components/ui/Button/Button.test.tsx` (tayyor, tegma)

## Props
`ButtonHTMLAttributes<HTMLButtonElement>` ni kengaytiradi, qo'shimcha:

| Prop | Tip | Default |
|---|---|---|
| variant | 'primary', 'secondary', 'outline' | 'primary' |
| size | 'sm', 'md', 'lg' | 'md' |
| fullWidth | boolean | false |
| leftIcon, rightIcon | ReactNode | yo'q |

`type` default qiymati `'button'`. Qolgan native propslar `<button>` ga uzatiladi.
CSS klass nomlari: `button`, `primary`, `secondary`, `outline`, `sm`, `md`, `lg`, `fullWidth`, `icon`.
Har bir ikonka `aria-hidden="true"` bo'lgan `<span>` ichida.

## Ko'rinish (Figma)
- Hammasi: flex, markazda, oraliq 12px, radius `--radius-pill`, `--font-medium`, matn bir qatorda
- sm: balandlik 44px, yon padding 24px, matn 14px
- md: balandlik 52px, yon padding 54px, matn 16px
- lg: balandlik 60px, yon padding 54px, matn 16px
- primary: qora fon, oq matn
- secondary: oq fon, qora matn
- outline: shaffof fon, qora matn, 1px `--color-border` chegara
- hover: opacity 0.85; bosilganda: scale(0.98); o'tish 150ms, faqat CSS
- disabled: opacity 0.4, `cursor: not-allowed`, hover va bosish effekti yo'q
- focus: global stil yetarli, `outline` ni o'chirma

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Button` xatosiz o'tsa.
