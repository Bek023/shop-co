# 06. PasswordInput

**Yarat:** `src/components/ui/PasswordInput/PasswordInput.tsx`, `PasswordInput.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (PasswordInput bo'limi: bitta maydon, `aria-label="Password"`)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/PasswordInput/PasswordInput.test.tsx` (tayyor, tegma)

**Props:** `Omit<InputProps, 'type' | 'rightElement'>` (`src/components/ui/Input/Input.tsx`). `interface PasswordInputProps extends Omit<...>` bo'sh bo'lib qolsa, eslint xato beradi: u holda `type` alias ishlat.

## Mantiq
1. Tayyor `Input` ni ishlat. Boshida `type="password"`.
2. `rightElement` ga `<button type="button">`: matni `Show` yoki `Hide`, `aria-label` esa `Show password` yoki `Hide password`. Bosilganda `type` `text` va `password` orasida almashadi.
3. `disabled` bo'lsa tugma ham o'chadi.

## Ko'rinish
- Tugma: 14px, `--font-medium`, `--color-text-secondary`, hover'da qora; balandlik 44px

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run PasswordInput` xatosiz o'tsa.
