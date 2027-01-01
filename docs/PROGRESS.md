# SHOP.CO: ish holati

Oxirgi yangilanish: 2027-01-02. Sayt: `qwen/ui-components`, `main` ga [pull request #1](https://github.com/Bek023/shop-co/pull/1) ochiq. Backend: `qwen/backend` (shu branch'dan ajralgan).

## Qisqacha

- **Sayt (01-55) tayyor.** Hozircha ma'lumotlarni brauzerdan oladi.
- **Backend (56-63) boshlandi:** 56 tayyor, 57-63 qolgan. Sayt serverga hali ulanmagan. Reja: [backend.md](backend.md).
- 56-task commit'ida build, server tiplari, lint, prettier va 284 ta testning hammasi o'tgan.
- Komponentlar `/ui` sahifasida. Hamma sahifalar tayyor.
- Kodni lokal Qwen yozadi. Claude task beradi, tekshiradi, xatoni qaytaradi, lekin kodni o'zi tuzatmaydi.

Ko'rish: `npm run dev`, keyin brauzerda `/ui`.

## Bajarilgan tasklar

"Qaytarish": Claude xato topib, Qwen'ga necha marta qaytargani. Vaqt faqat Qwen ishlagan vaqt, tanaffuslarsiz.

| № | Nima | Qaytarish | Vaqt | Topilgan xato |
|---|---|---|---|---|
| 01 | Button | 0 | 72 daq | Vaqtning ko'pi Mac uxlab qolgani uchun |
| 02 | Rating | 0 | 5 daq | Yo'q CSS klassi, Claude olib tashlagan (qoida o'zgarishidan oldin) |
| 03 | ProductCard | 1 | 4 daq | Eski narx o'lchami |
| 04 | Input | 1 | 4 daq | `InputProps` export qilinmagan |
| 05 | FormField | 1 | 3 daq | Xato matnida `id` yo'q, test yiqilgan |
| 06 | PasswordInput | 0 | 2 daq | |
| 07 | Checkbox | 0 | 5 daq | |
| 08 | RadioGroup | 0 | 2 daq | Yo'q CSS klassi, Claude olib tashlagan |
| 09 | QuantityStepper | 1 | 5 daq | Formatlanmagan |
| 10 | ColorSwatch | 0 | 2 daq | |
| 11 | SizeChip | 0 | 3 daq | |
| 12 | Tabs | 1 | 11 daq | Eni to'liq emas |
| 13 | Accordion | 1 | 4 daq | Sarlavha va ikonka o'lchami |
| 14 | Select | 1 | 9 daq | Demoda ro'yxat kesilgan, keraksiz ref |
| 15 | Pagination | 1 | 5 daq | Eni to'liq emas, yo'q CSS klassi |
| 16 | RangeSlider | 1 | 4 daq | Tutqichlar $0 da qotib qolgan, ortiqcha ramka |
| 17 | Drawer | 1 | 6 daq | Oyna chetida qora chiziq |
| 18 | EmptyState | 1 | 5 daq | Sarlavha shrifti, ortiqcha namunalar |
| 19 | Toast | 1 | 6 daq | Telefonda matn 3 qatorga siqilgan |
| 20 | Mock ma'lumotlar | 3 | 43 daq + to'xtatilgan urinish | 7 mahsulotda boshqa kiyim rasmi, sharhlar soni bir xil. Birinchi qaytarishda Qwen tiqilib qolgan |
| 21 | Katalog mantig'i | 0 | 4 daq | |
| 22 | Mahsulot servisi | 0 | 4 daq | Testdagi sharh chegarasi ma'lumotga mos emas edi, Claude boshlashdan oldin tuzatgan |
| 23 | Savat holati | 0 | 4 daq | |
| 24 | Foydalanuvchi va sessiya | 0 | 10 daq | |
| 25 | Yo'llar va umumiy qobiq | 1 | 5 daq | Ikki sahifa `React.lazy` siz, 10 ta bir xil blok |
| 26 | TopBanner | 1 | 10 daq | CSS klasslar yozilgan, lekin komponentga ulanmagan (faqat suratda ko'ringan) |
| 27 | Header, desktop | 0 | 11 daq | |
| 28 | Header, mobil | 1 | 7 daq | Qidiruv maydoni chiziqqa yopishgan (faqat suratda ko'ringan) |
| 29 | Breadcrumbs | 0 | 2 daq | Ko'rinishi sahifaga qo'yilganda tekshiriladi |
| 30 | NewsletterBanner va Footer | 1 | 12 daq | Uchta o'lcham farqi: havolalar qadami, tugma, mobil oraliq |
| 31 | Hero va BrandsStrip | 1 | 13 daq | Telefonda rasm tagida bo'sh joy (faqat suratda ko'ringan, topshiriqda ham aytilmagan edi) |
| 32 | ProductGrid | 0 | 18 daq | |
| 33 | Mahsulot va uslub bloklari | 1 | 4 daq | Telefonda uslub nomi rasmdagi odam ustiga tushgan |
| 34 | ReviewCard va ReviewCarousel | 1 | 4 daq | Sarlavha matni, `id`, qator balandligi |
| 35 | Bosh sahifa | 0 | 4 daq | |
| 36 | FilterPanel | 2 | 7 daq | O'lcham tugmasi katta edi, telefonda ortiqcha bo'shliq |
| 37 | CatalogView | 1 | 9 daq | Telefonda filtr tugmasi joyi, saralash rangi |
| 38 | CategoryPage va SearchPage | 0 | 10 daq | |
| 39 | ProductGallery | 0 | 2 daq | |
| 40 | ProductInfo va toast | 0 | 31 daq | Testda mening xatoim bor edi (ikki `status`), Qwen kodi birinchi urinishda to'g'ri |
| 41 | ReviewsSection | 0 | 10 daq | |
| 42 | ProductPage | 1 | 10 daq | Savol-javobda saytda yo'q xizmatlar yozilgan edi |
| 43 | Hisob va promo kod | 0 | 2 daq | Shaxsiy kod ham 20% |
| 44 | CartItem va OrderSummary | 2 | 17 daq | Telefonda uzun nom siqilgan, birinchi tuzatish ko'rsatmam noto'g'ri edi |
| 45 | CartPage | 0 | 12 daq | Birinchi urinishda qabul qilindi |
| 46 | validation va useForm | 1 | 10 daq | setValue turi maydonga bog'landi |
| 47 | SignUpPage va LoginPage | 2 | yozilmagan | Promo kod telefonda ikki qatorga bo'lingan. Qizish sabab ish uzilgan, uchinchi urinish jurnali bo'sh |
| 48 | Buyurtma servisi | 0 | 5 daq | |
| 49 | ProfilePage va OrderList | 1 | 30 daq | Jadvalda `role`, uzun ism. Topshiriq katta edi: kontekst to'lib, Qwen fayllarni qayta o'qigan |
| 50 | CheckoutForm va CheckoutPage | 0 | 4 daq | Ikki kichik topshiriqqa bo'lingan, ikkalasi birinchi urinishda qabul qilindi |
| 51 | OrderPage | 0 | 3 daq | Birinchi urinishda qabul qilindi |
| 52 | To'liq xarid testi | 0 | Qwen kerak bo'lmadi | Saytda xato chiqmadi |
| 53 | Oraliq kengliklar | 0 | 2 daq | 13 sahifa va holat, 7 kenglik: aylanish va kesilgan matn yo'q. Bosish joylari 44px qilindi, footer havolalari 32px qoldi (Figma oralig'i) |
| 54 | Accessibility va klaviatura | 0 | to'xtatilgan | Kod birinchi urinishda to'g'ri. Claude testida `scrollIntoView` yo'q edi, Qwen shu ustida tiqilib qolgani uchun to'xtatilgan |
| 55 | Tezlik | 1 | 3 daq | Yuklanishda footer sakragan. Lighthouse mobil, 6 sahifa: Performance 97-100, Accessibility 97-100, qolganlari 100 |
| 56 | Server asosi va baza | 1 | to'xtatilgan + 2 daq | Claude testida xato bor edi (`beforeEach` mock'ni qaytargan, Vitest uni chaqirgan). Qwen shuni qidirib tiqilgan, to'xtatilgan. Keyin sinov yozuvlari tozalandi, uzilgan so'rovga javob tuzatildi |

## Ochiq masalalar

- **Integral CF yo'q (pullik).** O'rnida bepul Archivo Black turibdi. Litsenziya olinsa: faylni `src/assets/fonts/` ga qo'yib, `src/styles/fonts.css` ga `'Integral CF'` uchun `@font-face` qo'shing, `tokens.css` da u birinchi turibdi.
- **Satoshi** fayli git'da yo'q (litsenziyasi tarqatishni taqiqlaydi, repo ochiq). Toza nusxada build o'tadi, lekin matn tizim shriftida chiqadi: faylni `src/assets/fonts/Satoshi-Variable.woff2` ga qo'lda qo'yish kerak. Hostingga joylashdan oldin hal qilinsin.
- **Rasmlar vaqtinchalik.** Mahsulot, hero, uslub, brend va to'lov rasmlari Figma skrinshotlaridan qirqilgan, sifati past.
- **`hero-mobile.webp` tepasida matn izi bor** (Figma suratidan qirqilgan), CSS tepasini kesib yashiradi. Asl rasm kelganda almashtiring.
- **Hudi rasmi yo'q**, hudilarda futbolka rasmi turadi. 42 ta mahsulotga 11 ta rasm.
- **Rang kontrasti:** eski narx (kulrang) va chegirma belgisi (qizil) WCAG AA dan past, Figma ranglari bo'lgani uchun o'zgartirilmagan.
- **Ma'lumotlar brauzerda:** akkaunt va buyurtmalar 60-62 tasklargacha `localStorage` da. Ular yangi bazaga o'tmaydi.
- **Hosting:** backend bilan Node ishlaydigan va diski saqlanadigan server kerak, statik hosting yetmaydi.
- **Ikonkalar qo'lda chizilgan**, Figma'dagi asli bilan almashtirish kerak.
- **Figma MCP limiti tugagan** (Starter tarif). Product Detail sahifasining rasmi olinmagan, faqat o'lchamlari bor (39-42 tasklar uchun kerak).
- `~/.claude/commands/qwen.md` da "2 marta chiqmasa, o'zing tuzat" qatori eskirgan. Amaldagi qoida: Claude tuzatmaydi, xatoni aytadi.

## Keyingi safar

1. OpenCode ilovasini oching (Qwen shu orqali ishlaydi, sessiyalar ilovada ko'rinadi).
2. `docs/qwen/tools/setup.sh` ni ishga tushiring.
3. Xotira qo'riqchisi: `~/.cache/shop-co-qwen/guard.sh` (fonda). `cool.sh` (harorat tanaffusi) ishlatilmaydi.
4. Keyingi task: **57, mahsulot va sharhlar API**. Talab fayli va testlari hali yozilmagan, avval Claude yozadi. Nimalarga e'tibor berish: [backend.md](backend.md), "Keyingi tasklar uchun eslatmalar".
5. Tekshiruvdan keyin: `~/.cache/shop-co-qwen/commit2.sh <raqam> "<commit matni>"`.

22-28 tasklarning tayyor testlari ishlatib bo'lindi. 29 va undan keyingi tasklar uchun Claude talabni aniqlashtirib, testni task boshlanishidan oldin yozadi (`~/.cache/shop-co-qwen/overlay/<№>/`, `stage.sh` ularni joyiga qo'yadi). Umumiy reja: [tasks/README.md](tasks/README.md).

Figma suratlari va o'lchamlari (`metadata.xml`): `docs/figma/`. Figma limiti tugagan, shuning uchun solishtirishda shulardan foydalaning.

## Skriptlar (`docs/qwen/tools/`)

| Fayl | Vazifasi |
|---|---|
| `setup.sh` | Ish papkasini tayyorlaydi (`~/.cache/shop-co-qwen`) |
| `stage.sh <№> "<o'qiladigan fayllar>" "<maslahat>"` | Talab va testlarni commit qiladi, taskni Qwen'ga beradi, natijani tekshiradi |
| `run.sh <belgi> <topshiriq fayli>` | Bitta topshiriqni ilova orqali yuboradi, masalan xato qaytarish (`t21-a2`) |
| `look.sh`, `check.sh` | O'zgarishlar; build, lint, test va prettier |
| `commit2.sh` | Faqat talabda yozilgan fayllarni, hamma tekshiruv o'tsa, commit qiladi |
| `shot2.sh` | `/ui` ning oxirgi bo'limini 1024 va 390px da suratga oladi |
| `cool.sh` | Ishlatilmaydi. Chip 90°C dan ikki o'lchovda oshsa: Qwen to'xtaydi, model xotiradan chiqadi, 10 daqiqa tanaffus |
| `guard.sh` | Xotira 83% ga yetsa modelni bo'shatadi |
| `step.sh`, `commit.sh` | 04-19 komponentlar uchun ishlatilgan eski variantlar |

`stop.flag` fayli ish papkasida bo'lsa, `stage.sh` yangi task boshlamaydi.

## Saboqlar

- **Qwen'ga kichik va aniq topshiriq bering.** "Har xil qil" kabi noaniq gap uni uzoq o'ylatadi. 20-taskda bitta javob 7 daqiqa ketib, hech narsa yozilmagan. Aniq qiymatli ikkita kichik topshiriq 5 daqiqada bajarilgan.
- **Javob chegarasi** `~/.config/opencode/opencode.json` da 8192 dan 16384 ga ko'tarilgan. Tiqilib qolishni bu hal qilmaydi, topshiriqni maydalash kerak.
- **Testlar ko'rinishni tekshirmaydi.** Tabs, Pagination, Drawer va Toast xatolari faqat suratda ko'ringan. Mobil o'lchamni ham suratga oling.
- **Tez-tez takrorlanadigan xatolar:** `width: 100%` unutilishi, CSS'da yo'q klass, `:focus-visible` ning umumiy qoidasi `outline: none` dan ustun kelishi.
- **Harorat:** og'ir taskda chip 2 daqiqada 90°C dan oshishi mumkin. Ventilyator to'liq tezlikda bo'lsa, tanaffuslar kamroq. Ish tugagach "Auto" ga qaytaring.
- **Test yiqilsa, avval testni ham tekshiring.** 56-taskda xato testda edi. `beforeEach(() => mock.mockClear())` yozmang, qavs ichida yozing: `beforeEach(() => { mock.mockClear(); })`.
