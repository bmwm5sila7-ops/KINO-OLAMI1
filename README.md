# KINO OLAMI — Zamonaviy Kino Platformasi

**KINO OLAMI** — HTML5, CSS3 va Vanilla JavaScript asosida yaratilgan zamonaviy, tezkor va minimalist kino katalogi hamda tomosha platformasi.

## Loyiha tuzilmasi

```text
kino-olami/
├── index.html                  # Semantik HTML5 sahifa tuzilmasi
├── style.css                   # Qora/to‘q kulrang dizayn va responsive uslublar
├── app.js                      # Qidiruv, filtr, saralash, sevimlilar va modal mantiqi
├── assets/
│   ├── favicon.svg             # Sayt ikonkasi
│   ├── poster-fallback.svg     # Rasm yuklanmaganda ko‘rinadigan zaxira poster
│   └── posters/                # Katalog filmlari uchun vektor posterlar
├── src/
│   └── assets/
│       └── images/             # Hero va asosiy filmlar uchun yuqori sifatli posterlar
└── README.md                   # O‘rnatish va joylashtirish qo‘llanmasi
```

## Asosiy imkoniyatlar

- **Minimalist qorong‘i dizayn:** Qora (`#070709`), to‘q kulrang (`#111115`) va qizil (`#E50914`) aksent ranglar uyg‘unligi.
- **Tezkor qidiruv:** Sarlavha, rejissyor yoki tavsif bo‘yicha darhol filtrlash (`/` klavishi bilan tezkor ochish).
- **Janr va yil filtrlari:** Jangari, komediya, fantastika, drama, sarguzasht, multfilm, dahshat va o‘zbek kinolari.
- **Saralash:** Reyting, alifbo (A–Z) va chiqarilgan yil bo‘yicha.
- **Sevimlilar (`localStorage`):** Saqlangan kinolar brauzer yopilib qayta ochilganda ham saqlanib qoladi.
- **Xavfsiz video pleyer:** Rasmiy video havolasi bo‘lmagan filmlar uchun buzilgan pleyer o‘rniga `"Video hozircha mavjud emas"` xabari ko‘rsatiladi. Administrator rasmiy `.mp4`/`.webm` havolasini alohida bo‘lim orqali ulashi mumkin.
- **Klaviatura va mobil moslashuv:** `ESC` bilan oynalarni yopish, mobil menyu va barcha ekran o‘lchamlariga moslashuv.

## VS Code orqali ishga tushirish

1. Loyiha papkasini **VS Code** dasturida oching (`File -> Open Folder`).
2. **Usul A (Live Server — eng oson):**
   - VS Code Extensions bo‘limidan **Live Server** (Ritwick Dey) kengaytmasini o‘rnating.
   - `index.html` faylini ochib, pastki o‘ng burchakdagi **Go Live** tugmasini bosing.
3. **Usul B (Terminal orqali):**
   - Terminalni oching (`Ctrl + ~`) va quyidagi buyruqlardan birini bajaring:
     ```bash
     npx serve .
     ```
     yoki Node.js / Vite muhitida:
     ```bash
     npm install
     npm run dev
     ```

## Ixtiyoriy TMDB API integratsiyasi

Xavfsizlik talablariga ko‘ra API kaliti hech qachon frontend (`app.js`) kodiga yozilmaydi. `app.js` faylidagi `fetchOptionalRemoteCatalog()` funksiyasi `/api/movies` manziliga so‘rov yuboradi. Agar backend proxy serveringiz `/api/movies` endpointi orqali TMDB ma’lumotlarini qaytarsa, sayt avtomatik ravishda uni yuklaydi; aks holda ichki 14 ta namunaviy film katalogi bilan muammosiz ishlaydi.

## Bepul internetga joylashtirish (Deploy)

### 1. Netlify orqali (eng tezkor usul)
1. [app.netlify.com/drop](https://app.netlify.com/drop) sahifasini oching va bepul hisobga kiring.
2. Loyiha papkasini (yoki `npm run build` dan keyingi `dist/` papkasini) brauzerga sudrab tashlang.
3. Bir necha soniyada saytingiz uchun tayyor HTTPS havola beriladi.

### 2. GitHub Pages orqali
1. GitHub’da yangi repository yarating va loyiha fayllarini yuklang (`git push`).
2. Repository sahifasida **Settings -> Pages** bo‘limiga kiring.
3. **Source** sifatida `Deploy from a branch`, branch sifatida `main` (papka: `/ (root)`) ni tanlab **Save** tugmasini bosing.
4. 1–2 daqiqa ichida saytingiz `https://<username>.github.io/<repo-name>/` manzilida ishga tushadi.
