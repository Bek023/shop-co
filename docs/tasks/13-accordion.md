# 13. Accordion

**Yarat:** `src/components/ui/Accordion/Accordion.tsx`, `Accordion.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Accordion bo'limi: ochiq va yopiq (`defaultOpen={false}`), eni 247px)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Accordion/Accordion.test.tsx` (tayyor, tegma)

Filtr panelidagi bitta yig'iladigan bo'lim.

**Props:** `title: string`, `defaultOpen?: boolean` (default `true`), `children: ReactNode`.

## Mantiq
1. `<h3>` ichida `<button type="button">`: `aria-expanded`, `aria-controls`. Ikonka `chevron-down.svg`, `alt=""`.
2. Tarkib `<div id>` ichida doim DOM'da turadi, yopiqda `hidden` atributi bor (ichidagi holat yo'qolmasin). CSS'dagi `display` `hidden` ni bekor qilmasin.

## Ko'rinish (Figma)
- Tugma: eni to'liq, sarlavha chapda, ikonka o'ngda, 20px, `--font-bold`, `min-height: 44px`
- Ochiqda ikonka 180deg burilgan (tepaga qaraydi), o'tish 200ms
- Sarlavha va tarkib orasi 12px

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Accordion` xatosiz o'tsa.
