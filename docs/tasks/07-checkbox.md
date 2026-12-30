# 07. Checkbox

**Yarat:** `src/components/ui/Checkbox/Checkbox.tsx`, `Checkbox.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Checkbox bo'limi: belgilanmagan, `defaultChecked`, `error`, `disabled`)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Checkbox/Checkbox.test.tsx` (tayyor, tegma)

**Props:** `Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>` ni kengaytiradi, qo'shimcha `label: ReactNode`, `error?: string`.

## Mantiq
1. `<label>` ichida haqiqiy `<input type="checkbox">`, belgi uchun `<span aria-hidden="true">` va yorliq matni. Native propslar `<input>` ga.
2. `error` bo'lsa `<label>` dan keyin `<p id>`; `<input>` da `aria-invalid="true"` va `aria-describedby`.

## Ko'rinish
- `<input>` ko'zga ko'rinmaydi, lekin focus oladi: `position: absolute; opacity: 0`, o'lchami quti bilan bir xil. `display: none` ishlatma
- Quti: 20px, radius `--radius-small`, 1px `--color-text-muted` chegara. Belgilanganda qora fon va `check.svg` (`:checked + .box`)
- Belgi rasmi faqat belgilanganda ko'rinadi (CSS bilan)
- Focus: `:focus-visible + .box` da 2px qora outline, offset 2px
- Yorliq: 14px, `--color-text-secondary`, oraliq 12px, `min-height: 44px`, vertikal markazda
- Xatoda quti chegarasi va xato matni (14px) `--color-discount`; disabled: opacity 0.4

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Checkbox` xatosiz o'tsa.
