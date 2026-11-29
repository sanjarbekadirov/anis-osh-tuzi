# Anis osh tuzi — sayt

«Anis» osh tuzi brendi uchun bir sahifali sayt (UZ / RU). Build kerak emas — oddiy statik fayllar, GitHub Pages'da ishlaydi.

Jonli sayt: https://sanjarbekadirov.github.io/anis-osh-tuzi/

## Tuzilma

| Fayl | Nima uchun |
|---|---|
| `index.html` | Sahifa markupi |
| `data/site-config.js` | **Barcha tahrirlanadigan ma'lumot**: kontaktlar, texnologiya, sertifikatlar, B2B shartlar, texnik pasport, viloyatlar, do'konlar, `TELEGRAM_PROXY_URL` |
| `data/recipes.js` | Retseptlar (UZ / RU) |
| `assets/js/i18n.js` | Interfeys matnlari (UZ / RU) |
| `assets/js/*.js` | Mantiq: til, kalkulyator, mahsulotlar + drawer, retsept modali, forma |
| `assets/css/style.css` | Uslublar |
| `img/` | Rasmlar (WebP) |
| `cloudflare-worker/` | Arizani Telegram'ga yuboruvchi proksi (alohida deploy qilinadi) |
| `DESIGN.md` | Ranglar, shriftlar, guidebook qoidalari |

## Ma'lumotni yangilash

`data/site-config.js` ni oching va `TODO:` izohli maydonlarni to'ldiring. Bo'sh maydon saytda ko'rinmaydi (bo'sh havola yoki `[...]` chiqmaydi), shuning uchun aniq bo'lmagan ma'lumotni yozmang.

## Forma

Forma arizani `TELEGRAM_PROXY_URL` ga yuboradi. Bot token frontendda yo'q. Worker'ni qanday ishga tushirish — `cloudflare-worker/README.md`.

## Til

Sahifa UZ va RU da ishlaydi. Tanlangan til brauzerda eslab qolinadi; `?lang=ru` havolasi rus tilida ochadi.
