# 47. SignUpPage va LoginPage

**Bosqich:** 8. Sign Up, Login, Profil
**Yarat:** `src/features/auth/AuthCard/`, `src/pages/SignUpPage/`, `src/pages/LoginPage/`
**O'zgartir:** `src/App.tsx`
**Test:** `src/pages/SignUpPage/SignUpPage.test.tsx`, `src/pages/LoginPage/LoginPage.test.tsx` (tayyor bo'ladi, tegma)

- AuthCard: markazda, eni 505px, 1px chegara, radius 20px, padding 24px; mobilda to'liq en. Sarlavha `<h1>` 32px `--font-bold`.
- Sign Up: Name, Email, Password (kamida 8), Confirm password, "I agree to the terms" , Create Account; Log in havolasi. Email band bo'lsa Email ostida xato. Muvaffaqiyat: shu sahifada promo kod, Copy va Start shopping.
- Login: Email, Password, Log In; Sign Up havolasi. Xato: "Wrong email or password". Keyin `location.state.from` ga (faqat ichki yo'l), aks holda `/`.
- Kirgan foydalanuvchi bu manzillarda `/profile` ga yo'naltiriladi (Sign Up muvaffaqiyat ekrani bundan mustasno). `autoComplete` qiymatlari to'g'ri.

- Aniq matnlar: sarlavhalar "Sign Up" va "Log In"; muvaffaqiyat "Welcome, {ism}!", toast "Promo code copied", "Start shopping" (`/category/all`). Xatolar: "The passwords do not match.", "Please accept the terms.", "This email is already registered."; login xatosi `role="alert"`.
- Ichki yo'l: `/` bilan boshlanadi, ikkinchi belgisi `/` yoki `\` emas.

## Tayyor bo'ldi, agar

`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
