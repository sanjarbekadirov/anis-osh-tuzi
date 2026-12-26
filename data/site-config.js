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
  // Sayt manzili. Domen olingach shu yerga yozing (https:// bilan boshlanib, / bilan tugasin) va
  // python3 tools/build.py ni ishga tushiring. github.io turganda sayt Google'dan yashirin bo'ladi.
  siteUrl: "https://sanjarbekadirov.github.io/anis-osh-tuzi/",

  // TODO: Cloudflare Worker manzili (cloudflare-worker/README.md ga qarang),
  // masalan "https://anis-telegram-proxy.<akkaunt>.workers.dev".
  // Bo'sh bo'lsa, forma arizani yubormaydi va foydalanuvchiga aloqa ma'lumotlarini ko'rsatadi.
  TELEGRAM_PROXY_URL: "",

  // Raqamlar — faqat brendning Instagram sahifasida (@anis.oshtuzi) aytilgan ma'lumotlar.
  // Bo'sh massiv ([]) bo'lsa, raqamlar bloki ko'rinmaydi. `value` — raqam, `suffix` — undan keyingi belgi.
  // Tasdiqlansa qo'shish mumkin: yillik ishlab chiqarish (t), yetkazib beriladigan viloyatlar, dilerlar soni.
  stats: [
    { value: 20, suffix: "+", label: { uz: "yillik tajriba", ru: "лет опыта" } },
    { value: 4, suffix: "", label: { uz: "mamlakat dasturxonida: O‘zbekiston, Tojikiston, Qirg‘iziston, Afg‘oniston", ru: "страны: Узбекистан, Таджикистан, Кыргызстан, Афганистан" } },
    { value: 3, suffix: "", label: { uz: "bosqich: yuvish, tozalash, yodlash", ru: "этапа: промывка, очистка, йодирование" } }
  ],

  // Kompaniya sahifasidagi video. Bosh sahifa lavhalari: media/zavod-keng.mp4 va media/yo-1…4.mp4
  video: {
    // Kompaniya sahifasidagi to'liq video YouTube'dan (faqat ID). Bo'sh bo'lsa, `full` fayl ishlatiladi.
    youtube: "D4JuOUuOZ3I",
    full: "",
    poster: "img/video-poster.webp"
  },

  company: {
    legalName: "«ANIS-PREMIUM-YAN» MChJ",
    legalNameRu: "ООО «ANIS-PREMIUM-YAN»"
  },

  // Manba: taplink.cc/anis.oshtuzi va Instagram'dagi «Lokatsiya» bo'limi (2026-12)
  contacts: {
    phone: "+998 88 099 50 50",
    phone2: "+998 95 899 50 50",
    address: {
      uz: "Sirdaryo viloyati, Yangiyer shahri, Sanoat hududi, Yuksalish MFY, Hamkorlik ko‘chasi, 32/1-uy",
      ru: "Сырдарьинская область, г. Янгиер, промзона, МСГ «Юксалиш», ул. Хамкорлик, д. 32/1"
    },
    mapQuery: "Yangiyer, Hamkorlik ko'chasi, 32/1",
    warehouse: {
      uz: "Toshkent shahri, Shayxontohur tumani, Mannon Uyg‘ur mahallasi, Shofayz ko‘chasi, 102A-uy",
      ru: "г. Ташкент, Шайхантахурский район, махалля Маннон Уйгур, ул. Шофайз, д. 102А"
    },
    warehouseMapQuery: "Toshkent, Shofayz ko'chasi, 102A",
    // TODO: ish vaqti, masalan { uz: "Du–Sh, 9:00–18:00", ru: "Пн–Сб, 9:00–18:00" }
    hours: { uz: "", ru: "" },
    instagram: "https://www.instagram.com/anis.oshtuzi",
    telegram: "https://t.me/anis_oshtuzi",
    facebook: "https://facebook.com/anis.oshtuzi",
    youtube: "https://www.youtube.com/@Anis.oshtuzi"
  },

  // Kanaldagi videolar (YouTube Shorts ID). `page`: qayerda ko'rinadi.
  reels: [
    { yt: "YXb-KacUDg0", img: "img/v-baxtiyor.webp", name: { uz: "Baxtiyor oshpaz", ru: "Бахтиёр-ошпаз" }, sub: { uz: "Oshpazlar chempioni, Versal to‘yxonasi", ru: "Чемпион среди поваров, тойхана Versal" } },
    { yt: "bUrokX6Teas", img: "img/v-xasan.webp", name: { uz: "Xasan aka", ru: "Хасан-ака" }, sub: { uz: "Marinno shashlik market", ru: "Marinno Shashlik Market" } },
    { yt: "2DeR35yg0jU", img: "img/v-tass.webp", name: { uz: "@tass_cooking", ru: "@tass_cooking" }, sub: { uz: "Retseptlari bilan tanish", ru: "Известна своими рецептами" } },
    { yt: "9-1Qg5Jae7U", img: "img/v-oshpazlar.webp", name: { uz: "Oshpazlar", ru: "Повара" }, sub: { uz: "O‘z tanlovini aytdi", ru: "Рассказали о своём выборе" } }
  ],
  storyVideo: { yt: "qbf5hCODg7I", img: "img/v-tarix.webp" },

  // Brend tarixi (manba: Instagram postlari). Kompaniya sahifasida ko'rinadi.
  timeline: [
    { year: "2011", t: { uz: "Bozorga chiqdik", ru: "Вышли на рынок" }, d: { uz: "Anis osh tuzi ilk bor do‘kon javonlarida.", ru: "Соль Anis впервые на полках магазинов." } },
    { year: "2013", t: { uz: "Tanaffus", ru: "Пауза" }, d: { uz: "Ishlab chiqarish to‘xtadi. Javondagi joyimiz bo‘sh qoldi.", ru: "Производство остановилось. Наше место на полке опустело." } },
    { year: "2026", t: { uz: "Qaytdik", ru: "Вернулись" }, d: { uz: "Germaniya va Turkiya texnologiyalari, yangi qadoq. Tuz esa o‘sha-⁠o‘sha.", ru: "Технологии Германии и Турции, новая упаковка. А соль всё та же." } },
    { year: { uz: "Okt. 2026", ru: "Окт. 2026" }, t: { uz: "Halol sertifikati", ru: "Сертификат халяль" }, d: { uz: "UK Certification & Inspection tomonidan berildi.", ru: "Выдан UK Certification & Inspection." } },
    { year: { uz: "Noy. 2026", ru: "Ноя. 2026" }, t: { uz: "Chegaradan oshdik", ru: "Вышли за границу" }, d: { uz: "Tojikiston, Qirg‘iziston va Afg‘oniston dasturxonlarida.", ru: "На столах Таджикистана, Кыргызстана и Афганистана." } }
  ],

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
    { id: "toshkent-sh", hex: [5, -1], uz: "Toshkent shahri", ru: "г. Ташкент" },
    { id: "toshkent-v", hex: [6, 0], uz: "Toshkent viloyati", ru: "Ташкентская обл." },
    { id: "andijon", hex: [8, 1], uz: "Andijon", ru: "Андижан" },
    { id: "buxoro", hex: [2, 1], uz: "Buxoro", ru: "Бухара" },
    { id: "fargona", hex: [7, 1], uz: "Farg‘ona", ru: "Фергана" },
    { id: "jizzax", hex: [4, 1], uz: "Jizzax", ru: "Джизак" },
    { id: "xorazm", hex: [1, 0], uz: "Xorazm", ru: "Хорезм" },
    { id: "namangan", hex: [7, 0], uz: "Namangan", ru: "Наманган" },
    { id: "navoiy", hex: [2, 0], uz: "Navoiy", ru: "Навои" },
    { id: "qashqadaryo", hex: [3, 1], uz: "Qashqadaryo", ru: "Кашкадарья" },
    { id: "qoraqalpogiston", hex: [0, 0], uz: "Qoraqalpog‘iston", ru: "Каракалпакстан" },
    { id: "samarqand", hex: [3, 0], uz: "Samarqand", ru: "Самарканд" },
    { id: "sirdaryo", hex: [5, 0], uz: "Sirdaryo", ru: "Сырдарья" },
    { id: "surxondaryo", hex: [4, 2], uz: "Surxondaryo", ru: "Сурхандарья" }
  ],

  // Savdo nuqtalari. `region` — yuqoridagi `id`lardan biri. Ro'yxati bo'sh viloyat dilerlik taklifini ko'rsatadi.
  // TODO: do'kon va dilerlarni qo'shing:
  // { region: "samarqand", name: { uz: "Diler: ...", ru: "Дилер: ..." }, address: { uz: "...", ru: "..." }, phone: "+998 ..." }
  stores: [
    { region: "sirdaryo", home: true, name: { uz: "Anis zavodi", ru: "Завод Anis" },
      address: { uz: "Yangiyer shahri, Sanoat hududi, Hamkorlik ko‘chasi, 32/1-uy", ru: "г. Янгиер, промзона, ул. Хамкорлик, д. 32/1" }, phone: "+998 88 099 50 50", mapQuery: "Yangiyer, Hamkorlik ko'chasi, 32/1" },
    { region: "toshkent-sh", home: true, name: { uz: "Toshkentdagi ombor", ru: "Склад в Ташкенте" },
      address: { uz: "Shayxontohur tumani, Shofayz ko‘chasi, 102A-uy", ru: "Шайхантахурский район, ул. Шофайз, д. 102А" }, phone: "+998 95 899 50 50", mapQuery: "Toshkent, Shofayz ko'chasi, 102A" }
  ]
};
