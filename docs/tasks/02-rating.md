# 02. Rating

**Yarat:** `src/components/ui/Rating/Rating.tsx`, `Rating.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Rating bo'limi: 5, 4.5, 3, `showValue={false}`)
**Namuna:** `src/components/ui/DiscountBadge/`
**Test:** `src/components/ui/Rating/Rating.test.tsx` (tayyor, tegma)

## Props
- `value: number`
- `showValue?: boolean`, default `true`

## Mantiq
1. `value` ni 0 va 5 oralig'iga cheklab, eng yaqin 0.5 ga yaxlitla: 4.2 dan 4, 4.3 dan 4.5, 4.8 dan 5.
2. To'liq yulduzlar, keyin kerak bo'lsa bitta yarim yulduz. Bo'sh yulduz chizilmaydi (Figma'da yo'q).
3. Yulduzlar qatori: `role="img"`, `aria-label="Rating: 4.5 out of 5"` (cheklangan, yaxlitlanmagan qiymat).
4. Har bir yulduz `<img alt="">`, `data-star="full"` yoki `data-star="half"`.
5. Yonidagi matn: `4.5/5`, bitta kasr raqami bilan (4 bo'lsa `4.0/5`), `aria-hidden="true"`.

## Ko'rinish (Figma)
- Ikonkalar: `src/assets/icons/star.svg` va `star-half.svg` (import qil, qayta chizma)
- Yulduz balandligi desktop 17px, mobil 14px, eni `auto`; oraliq desktop 6px, mobil 5px
- Yulduzlar va matn orasi: desktop 13px, mobil 11px
- Matn: desktop 14px, mobil 12px; `4.5/` qora, `5` esa `--color-text-secondary`

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Rating` xatosiz o'tsa.
