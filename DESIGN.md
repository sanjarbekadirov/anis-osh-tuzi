# Anis osh tuzi — DESIGN.md

Yo'nalish: **B «Dasturxon»** asos, C dan magenta mahsulot bloki va yuguruvchi qator, D dan kristall animatsiya.
Sabab: reklama suratlari tayyor, «osh tuzi» nomi taomni birinchi o'ringa qo'yadi, ommaviy xaridorga issiq ko'rinadi.

## Rang
| Token | Qiymat | Vazifasi |
|---|---|---|
| `--magenta` | #AE195F | Brend: tugmalar, havolalar, Oliy nav, hamkorlik bloki |
| `--wine` | #2A0816 | To'q bo'limlar foni (hero, osh, footer) |
| `--wine-2` | #45102A | To'q fondagi kartochka, chiziq |
| `--blush` | #F6B7D2 | To'q fondagi urg'u matn |
| `--paper` | #FCF7F9 | Yorug' bo'limlar foni |
| `--white` | #FFFFFF | Kartochka, header |
| `--ink` | #030303 | Asosiy matn (guidebook: Black 030303) |
| `--muted` | #6E5A64 | Ikkinchi darajali matn |
| `--line` | #EADCE2 | Chiziqlar, ramkalar |
| `--sky` | #1F6FBF | Faqat Birinchi nav (paket ko'ki) |

Sayt bitta yorug' mavzuda (dark mode yo'q). To'q bo'limlar ataylab ishlatiladi.

## Tipografiya
- Display: **Tenor Sans** 400 (bitta og'irlik) — UZ va RU uchun bitta shrift. Barcha sarlavhalar.
- Nega: guidebook'dagi Fahkwang'da kirill harflari yo'q; ikki tilda bir xil ko'rinish uchun saytda Tenor Sans tanlandi (2026-12). Bosma materiallarda Fahkwang qoladi.
- Matn va UI: **Helvetica Now Display** (brendbuk; litsenziya olinguncha **Inter Tight**), zaxira Arial (guidebook ruxsat beradi).
- Ziddiyat: guidebook korporativ shrift faqat Fahkwang deydi, brendbuk matn uchun Helvetica Now'ni ko'rsatadi. Hozircha matn Helvetica uslubida — brend jamoasi bilan aniqlashtirish kerak.
- Shkala (desktop): 88 / 56 / 40 / 28 / 20 / 17 / 14 / 12 px. Matn 17px, qator 1.6.
- Katta harfli yorliqlar: 12px, 600, letter-spacing .14em.

## Masofa
- 8px asosli shkala: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Bo'limlar orasi: desktop 112px, mobil 72px. Kontent kengligi 1200px.

## Shakl
- Radius: 4px (kartochka, input), 999px (tugma, chip).
- Imzo shakl: logodagi **beshburchak** — rasm maskasi va ikonka asosi.
- Soya deyarli yo'q; faqat paket rasmlarida yumshoq soya.

## Komponentlar
- Tugmalar: asosiy (magenta fon, oq matn), ikkinchi (ramkali), to'q fonda — oq fon/magenta matn. Hover: biroz qorayadi; focus: 2px konturli halqa.
- Chip: viloyat va qadoq hajmi uchun, tanlangani to'ldirilgan.
- Forma: label har doim ko'rinadi, input 48px balandlik.

## Rasm va ikonkalar
- Fotosurat: issiq, oshxona va dasturxon. Matn yozilgan reklama rasmlari ishlatilmaydi.
- Paketlar: yakunda shaffof PNG.
- Ikonkalar: brendbukdagi beshburchak ichidagi oq ikonka uslubi.

## Guidebook qoidalari
- Logo: magenta fonda faqat oq; qora fonda magenta yoki oq; cho'zish, burish, rang almashtirish taqiqlangan. Atrofida beshburchak o'lchamida bo'sh joy.
- Eng kichik o'lcham: gorizontal logo 15 mm (ekranda ≈ 60px kenglik).
- Naqsh: olti burchakli chiziqli «asal ari uyasi» tasmasi — magenta fonda pastki chet (bloknot, sumka kabi). Saytda: hamkorlik bloki.
- Beshburchaklar sochilmasi — magenta yoki oq fonning bir chetida, katta-kichik aralash.

## Asosiy g'oya: «Bir chimdim tuz» (2026-12)
Logo — tuz kristallari uyumi (guidebook). Harakatlar shu g'oyadan chiqadi, bezak uchun qo'shilmaydi.
- **Hero:** fonda zavod videosi (vino rangli parda ostida), oldida logodagi 16 kristall sof oq rangda. Kristall shakllari o'zgartirilmaydi, ichiga video yoki rasm qo'yilmaydi, tuz yomg'iri yo'q.
- **Tuz yo'li:** bitta kristall pastga tushadi, rangi xom tusdan magentaga o'tadi. Oyna shakli har bosqichda almashadi.
- **Tarix:** faqat raqam va matn, rasm yo'q. 2011 to'la, 2013 ichi bo'sh kontur (joyimiz bo'sh qolgan yil), 2026 ekranda to'ladi. Fon — vino rangi.
- **Taom tanlash:** fon navga qarab o'zgaradi: ko'k — Birinchi nav, to'q pushti — Oliy nav.
- **Xarita:** olti burchakli kataklar (bloknotdagi naqsh). Pushti katak — Anis manzili bor viloyat.
- Paket harakati faqat sichqoncha paket ustida turganda ishlaydi.
- «Harakatni kamaytirish» rejimida hammasi tinch holatda ko'rinadi.
- O'zbekcha belgilar: o‘ g‘ (‘) va tutuq (’). To'g'ri apostrof (') ishlatilmaydi.

## Yumshoq nur (2026-12)
Fonlarda faqat bitta gradient turi bor: mahsulot yoki surat ortidan, bo'limning o'z rangida tushadigan nur.
- Pushti va ko'k bitta fonda aralashmaydi: ko'k — Birinchi nav, pushti — Oliy nav.
- Tugma, sarlavha va kartochkalarga gradient berilmaydi.
- Oq matn ostidagi nur #CB3A7E yoki #2C74BD dan yorug' bo'lmaydi (kontrast 4.5:1).
