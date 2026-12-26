/*
 * Anis osh tuzi — sayt sozlamalari (yagona tahrirlanadigan fayl).
 *
 * Qoidalar:
 *  - Matnli maydonlar ikki tilda: { uz: "...", ru: "..." }.
 *  - Bo'sh qoldirilgan maydon ("" yoki []) saytda KO'RINMAYDI: qator, havola yoki
 *    kartochka avtomatik yashiriladi. Shuning uchun taxminiy ma'lumot yozmang —
 *    aniq bo'lmasa bo'sh qoldiring.
 *  - "TODO:" izohli maydonlarni mijozdan olingan ma'lumot bilan to'ldiring.
 */
window.SITE_CONFIG = {
  siteUrl: "https://sanjarbekadirov.github.io/anis-osh-tuzi/",

  // TODO: Cloudflare Worker manzili (cloudflare-worker/README.md ga qarang),
  // masalan "https://anis-telegram-proxy.<akkaunt>.workers.dev".
  // Bo'sh bo'lsa, forma arizani yubormaydi va foydalanuvchiga aloqa ma'lumotlarini ko'rsatadi.
  TELEGRAM_PROXY_URL: "",

  // ⚠️ TAXMINIY RAQAMLAR — saytni serverga chiqarishdan oldin haqiqiylari bilan almashtiring!
  // Bo'sh massiv ([]) bo'lsa, raqamlar bloki saytda ko'rinmaydi.
  // `value` — faqat raqam (animatsiya uchun), `suffix` — undan keyingi belgi.
  stats: [
    { value: 20, suffix: "+", label: { uz: "yillik tajriba", ru: "лет опыта" } },                 // YouTube videodagi «20 yillik tajriba» bo'yicha
    { value: 20000, suffix: " t", label: { uz: "yiliga ishlab chiqarish", ru: "производство в год" } }, // TODO: TAXMINIY
    { value: 14, suffix: "", label: { uz: "viloyatga yetkaziladi", ru: "регионов поставок" } },    // TODO: TAXMINIY
    { value: 150, suffix: "+", label: { uz: "diler va savdo nuqtasi", ru: "дилеров и точек продаж" } } // TODO: TAXMINIY
  ],

  // Zavod videolari (media/ papkasida). `bg` — bosh sahifa fonidagi ovozsiz halqa,
  // `full` — Kompaniya sahifasidagi to'liq video. Fayl bo'lmasa, poster rasm ko'rsatiladi.
  video: {
    bg: "media/zavod-fon.mp4",
    bgPoster: "img/fon-poster.webp",
    // Kompaniya sahifasidagi to'liq video YouTube'dan (faqat ID). Bo'sh bo'lsa, `full` fayl ishlatiladi.
    youtube: "D4JuOUuOZ3I",
    full: "",
    poster: "img/video-poster.webp"
  },

  company: {
    legalName: "«ANIS-PREMIUM-YAN» MChJ",
    legalNameRu: "ООО «ANIS-PREMIUM-YAN»"
  },

  contacts: {
    // TODO: asosiy telefon, format: "+998 90 123 45 67"
    phone: "",
    address: {
      uz: "Sirdaryo viloyati, Yangiyer shahri, Hamkorlik ko‘chasi",
      ru: "Сырдарьинская область, г. Янгиер, ул. Хамкорлик"
    },
    // TODO: uy raqami (halol sertifikatida «1, 32» deb yozilgan — aniqlashtiring)
    house: "",
    // TODO: ish vaqti, masalan { uz: "Du–Sh, 9:00–18:00", ru: "Пн–Сб, 9:00–18:00" }
    hours: { uz: "", ru: "" },
    // TODO: to'liq havolalar, masalan "https://instagram.com/anis.uz", "https://t.me/anis_uz"
    instagram: "",
    telegram: "",
    // TODO: «eng yaqin nuqta» so'rovi uchun Telegram (bot yoki menejer). Bo'sh bo'lsa `telegram` ishlatiladi.
    telegramLocator: ""
  },

  // «Paketga tushguncha uch bosqich» matnlari.
  technology: {
    // TODO: yuvish usulini aniqlashtiring (suv turi, necha bosqich)
    washing: {
      uz: "Tuz toza suvda yuviladi: tuproq va begona aralashmalar ajratib olinadi.",
      ru: "Соль промывается чистой водой: удаляются грунт и посторонние примеси."
    },
    // TODO: tozalash usuli nomi (masalan, qayta kristallash, quritish, elash)
    cleaning: {
      uz: "Yuvilgan tuz quritiladi, tozalanadi va bir xil maydalikka keltiriladi, shuning uchun taomda tekis eriydi.",
      ru: "Промытая соль сушится, очищается и доводится до одного помола, поэтому равномерно растворяется в блюде."
    },
    iodine: {
      uz: "Tuzga yod qo‘shiladi. Yod qalqonsimon bez uchun kerak, organizm uni o‘zi ishlab chiqarmaydi.",
      ru: "Соль обогащается йодом. Он нужен щитовидной железе, а организм не вырабатывает его сам."
    },
    // TODO: aniq me'yor, masalan { uz: "Yod miqdori: 40 ± 15 mg/kg (O‘z DSt ...)", ru: "..." }
    iodineNorm: {
      uz: "Yod miqdori O‘z DSt talablariga muvofiq.",
      ru: "Содержание йода соответствует требованиям O‘z DSt."
    }
  },

  certificates: {
    halal: {
      issuer: "UKcert",
      number: "UQ-2026102423",
      validUntil: { uz: "23.10.2029 gacha", ru: "до 23.10.2029" },
      image: "img/halol-sertifikat.webp",
      imageLarge: "img/halol-sertifikat-katta.webp",
      imageSize: [840, 1188],
      pdf: "docs/anis-halol-sertifikati.pdf",
      verifyUrl: "https://www.ukcertifications.org.uk/verify"
    },
    // TODO: sifat sertifikati. `number` bo'sh bo'lsa, kartochka yashiriladi.
    quality: {
      standard: "",          // masalan "O‘z DSt 1103" yoki "GOST R 51574"
      number: "",            // sertifikat raqami
      validUntil: { uz: "", ru: "" },
      image: ""              // masalan "img/sifat-sertifikati.webp"
    }
  },

  // Hamkorlik bloki. `value` bo'sh bo'lsa, faqat sarlavha ko'rsatiladi.
  b2b: {
    terms: [
      // TODO: ulgurji narx shartlari
      { label: { uz: "Ulgurji narxlar", ru: "Оптовые цены" }, value: { uz: "", ru: "" } },
      // TODO: minimal partiya, masalan { uz: "1 blokdan", ru: "от 1 блока" }
      { label: { uz: "Minimal partiya", ru: "Минимальная партия" }, value: { uz: "", ru: "" } },
      // TODO: yetkazib berish hududlari
      { label: { uz: "Yetkazib berish", ru: "Доставка" }, value: { uz: "", ru: "" } }
    ]
  },

  // Mahsulot texnik pasporti. Bo'sh maydonlar drawer'da ko'rinmaydi.
  products: {
    oliy: {
      sizes: ["1"],
      images: { "1": "img/pk-oliy.webp" },
      specs: {
        // TODO: aniq raqam, masalan "≥ 98,4 %"
        nacl: { uz: "O‘z DSt talablariga muvofiq", ru: "Соответствует O‘z DSt" },
        iodine: { uz: "Kaliy yodat (KIO₃)", ru: "Йодат калия (KIO₃)" },
        iodineContent: { uz: "O‘z DSt talablariga muvofiq", ru: "Соответствует O‘z DSt" }, // TODO: masalan "40 ± 15 mg/kg"
        moisture: { uz: "", ru: "" },      // TODO: masalan "≤ 0,25 %"
        shelfLife: { uz: "", ru: "" },     // TODO: masalan "24 oy"
        packaging: { uz: "Polietilen paket", ru: "Полиэтиленовый пакет" }
      },
      perBlock: { "1": "" },               // TODO: 1 blok/qopdagi soni, masalan "20 dona"
      barcode: { "1": "" }                 // TODO: EAN-13
    },
    birinchi: {
      sizes: ["1", "3"],
      images: { "1": "img/pk-birinchi.webp", "3": "img/pk-birinchi-3kg.webp" },
      specs: {
        nacl: { uz: "O‘z DSt talablariga muvofiq", ru: "Соответствует O‘z DSt" }, // TODO
        iodine: { uz: "Kaliy yodat (KIO₃)", ru: "Йодат калия (KIO₃)" },
        iodineContent: { uz: "O‘z DSt talablariga muvofiq", ru: "Соответствует O‘z DSt" }, // TODO: masalan "40 ± 15 mg/kg"
        moisture: { uz: "", ru: "" },      // TODO
        shelfLife: { uz: "", ru: "" },     // TODO
        packaging: { uz: "Polietilen paket", ru: "Полиэтиленовый пакет" }
      },
      perBlock: { "1": "", "3": "" },      // TODO
      barcode: { "1": "", "3": "" }        // TODO
    }
  },

  regions: [
    { id: "toshkent-sh", uz: "Toshkent shahri", ru: "г. Ташкент" },
    { id: "toshkent-v", uz: "Toshkent viloyati", ru: "Ташкентская обл." },
    { id: "andijon", uz: "Andijon", ru: "Андижан" },
    { id: "buxoro", uz: "Buxoro", ru: "Бухара" },
    { id: "fargona", uz: "Farg‘ona", ru: "Фергана" },
    { id: "jizzax", uz: "Jizzax", ru: "Джизак" },
    { id: "xorazm", uz: "Xorazm", ru: "Хорезм" },
    { id: "namangan", uz: "Namangan", ru: "Наманган" },
    { id: "navoiy", uz: "Navoiy", ru: "Навои" },
    { id: "qashqadaryo", uz: "Qashqadaryo", ru: "Кашкадарья" },
    { id: "qoraqalpogiston", uz: "Qoraqalpog‘iston", ru: "Каракалпакстан" },
    { id: "samarqand", uz: "Samarqand", ru: "Самарканд" },
    { id: "sirdaryo", uz: "Sirdaryo", ru: "Сырдарья" },
    { id: "surxondaryo", uz: "Surxondaryo", ru: "Сурхандарья" }
  ],

  // TODO: do'kon va dilerlar. `region` — yuqoridagi `id`lardan biri.
  // Namuna:
  // { region: "sirdaryo", name: "Diler: ...", address: { uz: "Guliston sh., ...", ru: "г. Гулистан, ..." }, phone: "+998 ..." }
  stores: []
};
