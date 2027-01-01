# 12. Tabs

**Yarat:** `src/components/ui/Tabs/Tabs.tsx`, `Tabs.module.css`
**O'zgartir:** `src/pages/UiPage/UiPage.tsx` (Tabs bo'limi: Product Details, Rating & Reviews, FAQs, sodda matn bilan)
**Namuna:** `src/components/ui/Button/`
**Test:** `src/components/ui/Tabs/Tabs.test.tsx` (tayyor, tegma)

**Props:** `label: string`, `items: TabItem[]`, `defaultTabId?: string` (default birinchi tab). `TabItem` interface'ini export qil: `id: string`, `label: string`, `content: ReactNode`.

## Mantiq
1. `role="tablist"` (`aria-label={label}`), `role="tab"` tugmalar, bitta `role="tabpanel"`. `aria-selected`, `aria-controls`, `aria-labelledby` to'g'ri bog'lansin. id'lar oldiga `useId` qo'sh.
2. Roving tabindex: faol tab `tabIndex={0}`, qolganlari `-1`. Panel `tabIndex={0}`.
3. ArrowRight, ArrowLeft aylanib o'tadi, Home birinchi, End oxirgi. Focus ko'chishi bilan tab ham tanlanadi, `preventDefault` chaqir.
4. Faqat faol tab tarkibi chiziladi.

## Ko'rinish (Figma)
- Tablar teng kenglikda bir qatorda, pastda 1px `--color-border` chiziq
- Tab: 20px, `--color-text-secondary`, padding `0 8px 24px`; mobilda 16px, padding `12px 4px 16px`
- Faol: qora, `--font-medium`, pastda 2px qora chiziq (umumiy chiziq ustida)
- Panel: ustdan 24px

Ikonkalar `src/assets/icons/` da tayyor, import qil. Umumiy focus uslubi `global.css` da bor.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx vitest run Tabs` xatosiz o'tsa.
