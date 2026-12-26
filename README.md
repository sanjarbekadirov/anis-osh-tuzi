# Anis osh tuzi — sayt

«Anis» osh tuzi brendi uchun ko'p sahifali sayt (UZ / RU). Build kerak emas — oddiy statik fayllar, GitHub Pages'da ishlaydi.

Jonli sayt: https://sanjarbekadirov.github.io/anis-osh-tuzi/

## Tuzilma

| Fayl | Nima uchun |
|---|---|
> **Muhim:** matn, menyu yoki sozlama o'zgargandan keyin, commit'dan oldin ishga tushiring: `python3 tools/build.py`.
> Bu skript o'zbekcha matnni HTML ichiga yozadi (Google shu matnni ko'radi) va kesh versiyasini yangilaydi.

Kontakt, manzil, tarix va videolar manbasi: Instagram [@anis.oshtuzi](https://www.instagram.com/anis.oshtuzi), taplink.cc/anis.oshtuzi (2026-12).

### Sahifalar

| Fayl | Sahifa |
|---|---|
| `index.html` | Bosh sahifa |
| `biz-haqimizda.html` | Kompaniya |
| `mahsulotlar.html` | Mahsulotlar katalogi va solishtirish |
| `oliy-nav.html`, `birinchi-nav.html` | Mahsulot sahifalari (`#3kg` — 3 kg qadoq bilan ochiladi) |
| `sifat.html` | Sifat jarayoni va sertifikatlar |
| `hamkorlik.html` | Hamkorlar uchun + ariza formasi (`?sku=birinchi-3` — mahsulotni oldindan tanlaydi) |
| `retseptlar.html`, `qayerdan-olish.html`, `aloqa.html` | Retseptlar, savdo nuqtalari, kontaktlar |

Header, footer va dialoglar barcha sahifalarga `assets/js/layout.js` dan qo'yiladi — menyuni faqat shu yerda o'zgartiring.

### Fayllar

| Fayl | Nima uchun |
|---|---|
| `data/site-config.js` | **Barcha tahrirlanadigan ma'lumot**: kontaktlar, texnologiya, sertifikatlar, B2B shartlar, texnik pasport, viloyatlar, do'konlar, `TELEGRAM_PROXY_URL` |
| `data/recipes.js` | Retseptlar (UZ / RU) |
| `assets/js/i18n.js`, `assets/js/i18n-pages.js` | Interfeys va sahifa matnlari (UZ / RU) |
| `assets/js/*.js` | Mantiq: til, mahsulotlar + drawer, retsept modali, forma |
| `assets/js/live.js` | Jonli qismlar: hero'dagi tuz uyumi, tuz yo'li, 2013/2026 javoni, videolar, taom tanlash |
| `assets/css/style.css` | Uslublar |
| `tools/build.py` | Matnni HTML'ga yozuvchi skript |
| `img/` | Rasmlar (WebP) |
| `media/` | Zavod videosidan lavhalar: `zavod-keng.mp4` va `zavod-tel.mp4` (bosh sahifa foni: kompyuter va telefon uchun), `yo-1…4.mp4` (tuz yo'li) |
| `cloudflare-worker/` | Arizani Telegram'ga yuboruvchi proksi (alohida deploy qilinadi) |
| `DESIGN.md` | Ranglar, shriftlar, guidebook qoidalari |

## Ma'lumotni yangilash

`data/site-config.js` ni oching va `TODO:` izohli maydonlarni to'ldiring. Bo'sh maydon saytda ko'rinmaydi (bo'sh havola yoki `[...]` chiqmaydi), shuning uchun aniq bo'lmagan ma'lumotni yozmang.

## Forma

Forma arizani `TELEGRAM_PROXY_URL` ga yuboradi. Bot token frontendda yo'q. Worker'ni qanday ishga tushirish — `cloudflare-worker/README.md`.

## Til

Sahifa UZ va RU da ishlaydi. Tanlangan til brauzerda eslab qolinadi; `?lang=ru` havolasi rus tilida ochadi.

## O'z domeniga o'tish

1. `data/site-config.js` dagi `siteUrl` ga yangi manzilni yozing, masalan `https://domen.uz/`.
2. `python3 tools/build.py` ni ishga tushiring. Canonical, hreflang, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt` va
   `cloudflare-worker/wrangler.toml` dagi manzillar o'zi almashadi, `noindex` belgisi olib tashlanadi.
3. Commit qiling. Forma ulangan bo'lsa, Worker'ni qayta deploy qiling (`cloudflare-worker/README.md`).
