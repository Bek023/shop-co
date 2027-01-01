# 56. Server asosi va baza

**Bosqich:** 11. Backend
**Yarat:** `server/errors.ts`, `server/db.ts`, `server/router.ts`, `server/app.ts`, `server/http.ts`
**O'zgartir:** yo'q
**Test:** `server/app.test.ts`, `server/http.test.ts` (tayyor bo'ladi, tegma)

- `HttpError(status, code)`; javobi `{ error: code }`.
- `openDatabase(path)`: jadvallar, `foreign_keys`, `busy_timeout`, fayl bo'lsa WAL.
- `createApp({ db, now, secure, routes })`: `handle(request, ip)`. Noma'lum yo'l 404 `not-found`, boshqa metod 405 `method-not-allowed`, GET bo'lmagan so'rov JSON bo'lmasa 415 `json-required`, kutilmagan xato 500 `server-error`.
- `readJson`: 64 KB dan katta 413 `too-large`, buzuq yoki obyekt bo'lmagan JSON 400 `bad-json`.
- Har javobda `Cache-Control: no-store` va `X-Content-Type-Options: nosniff`.
- `http.ts`: tana 64 KB dan oshsa 413, o'qishni to'xtatadi. Bir nechta `Set-Cookie` saqlanadi.

## Tayyor bo'ldi, agar

Build, server tiplari, lint, prettier va shu task testlari xatosiz o'tsa.
