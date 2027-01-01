# 08. RadioGroup

**Yarat:** `src/components/ui/RadioGroup/RadioGroup.tsx`, `RadioGroup.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (RadioGroup bo'limi: `Payment method`: `Card` va `Cash on delivery`, `useState` bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/RadioGroup/RadioGroup.test.tsx` (tayyor, tegma)

**Props:** `label: string`, `options: RadioOption[]`, `value: string`, `onChange: (value: string) => void`. `RadioOption` interface'ini export qil: `value: string`, `label: string`.

## Mantiq
1. `<fieldset>` va `<legend>`. Har variant: `<label>` ichida haqiqiy `<input type="radio">`, belgi uchun `<span aria-hidden="true">`, matn.
2. `name` ni `useId` bilan yarat. Strelka tugmalari native radio orqali o'zi ishlaydi.

## Ko'rinish
- `fieldset` chegarasiz; `legend`: 16px, `--font-medium`, pastdan 12px
- Variantlar ustun bo'lib, oraliq 12px. Har biri: 1px `--color-border` chegara, radius `--radius-card`, padding 16px, 16px matn, oraliq 12px
- Tanlanganida chegara qora (`:has(:checked)`)
- Doira: 20px, 1px `--color-text-muted` chegara, tanlanganda ichida 10px qora nuqta. Doira uchun `border-radius: 50%` mumkin
- `<input>` ko'zga ko'rinmaydi, lekin focus oladi (`opacity: 0; position: absolute`). Focus'da doirada 2px qora outline

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run RadioGroup` xatosiz o'tsa.
