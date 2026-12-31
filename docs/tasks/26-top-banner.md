# 26. TopBanner

**Bosqich:** 3. Umumiy layout
**Yarat:** `src/components/layout/TopBanner/`
**O'zgartir:** `src/components/layout/Layout/`
**Test:** `src/components/layout/TopBanner/TopBanner.test.tsx` (tayyor bo'ladi, tegma)

- Qora fon, oq 14px matn: "Sign up and get 20% off to your first order." va tagiga chizilgan `Sign Up Now` havolasi (`/sign-up`). Balandlik desktop 38px, mobil 34px (12px matn).
- Yopish tugmasi (`aria-label="Close banner"`, matni `×`, oq) o'ngda (konteyner chetida), mobilda ham bor, bosish maydoni 44px. Yopilgach `sessionStorage` (`shopco.banner`) bo'yicha sessiya davomida chiqmaydi. Kirgan foydalanuvchiga ko'rsatilmaydi.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
