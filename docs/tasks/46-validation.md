# 46. Forma tekshiruvlari

**Bosqich:** 8. Sign Up, Login, Profil
**Yarat:** `src/utils/validation.ts`, `src/hooks/useForm.ts`
**O'zgartir:** yo'q
**Test:** `src/utils/validation.test.ts`, `src/hooks/useForm.test.tsx` (tayyor bo'ladi, tegma)

- `validation.ts`: `required, email, minLength(n), phone, postalCode, cardNumber` (Luhn, 13–19 raqam), `cardExpiry` (MM/YY, `now` parametri bilan, o'tgan oy xato), `cvc` (3–4 raqam). Har biri xato matni yoki `undefined` qaytaradi.
- `useForm({ initialValues, validate, onSubmit })`: `values, errors, submitting, setValue, handleSubmit, formRef`. Xatolar jo'natishda chiqadi, keyin maydon o'zgarganda yangilanadi. Birinchi xato maydonga focus. Jo'natish tugaguncha qayta jo'natilmaydi.

## Tayyor bo'ldi, agar
`npm run build`, `npm run lint`, `npx prettier --check src` va shu task testlari xatosiz o'tsa.
