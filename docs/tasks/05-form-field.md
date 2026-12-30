# 05. FormField

**Yarat:** `src/components/ui/FormField/FormField.tsx`, `FormField.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (FormField bo'limi: `Input` bilan 2 ta maydon: oddiy majburiy, xatoli. Maydon: `{(field) => <Input {...field} />}`)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/FormField/FormField.test.tsx` (tayyor, tegma)

**Props:**
- `label: string`
- `error?: string`
- `required?: boolean`, default `false`
- `children: (field: FieldProps) => ReactNode`

`FieldProps` interface'ini export qil: `id: string`, `required: boolean`, `invalid: boolean`, `'aria-describedby': string | undefined`.

## Mantiq
1. `id` ni `useId` bilan yarat. `<label htmlFor={id}>`.
2. `required` bo'lsa yorliqdan keyin `<span aria-hidden="true"> *</span>`.
3. `error` bo'lsa maydon ostida `<p>` ichida matn, uning `id` si `aria-describedby` ga beriladi, `invalid` esa `true`. Xato bo'lmasa `<p>` yo'q va `aria-describedby` `undefined`.

## Ko'rinish
- Ustun, oraliq 8px, eni 100%
- Yorliq: 16px, `--font-medium`. Yulduzcha: `--color-discount`
- Xato: 14px, `--color-discount`

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run FormField` xatosiz o'tsa.
