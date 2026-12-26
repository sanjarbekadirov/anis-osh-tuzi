/* Retseptlar (UZ / RU). Tahrirlash uchun shu faylni o'zgartiring. */
window.RECIPES = [
  {
    id: "osh",
    image: "img/taom-osh.webp", w: 708, h: 556,
    alt: { uz: "Laganda osh: go‘sht, sariq sabzi va sarimsoq bilan", ru: "Плов на лягане с мясом, морковью и чесноком" },
    title: { uz: "To‘y oshi", ru: "Свадебный плов" },
    time: { uz: "2 soat 30 daqiqa", ru: "2 ч 30 мин" },
    servings: { uz: "8 kishilik", ru: "8 порций" },
    product: "birinchi",
    ingredients: {
      uz: ["Guruch — 1 kg", "Go‘sht (mol yoki qo‘y) — 1 kg", "Sariq sabzi — 1 kg", "Piyoz — 3 dona", "O‘simlik yog‘i — 250 ml", "Sarimsoq — 2 bosh", "Zira — 1 osh qoshiq", "Anis osh tuzi — 1½ osh qoshiq (ta’bga ko‘ra)"],
      ru: ["Рис — 1 кг", "Мясо (говядина или баранина) — 1 кг", "Жёлтая морковь — 1 кг", "Лук — 3 шт.", "Растительное масло — 250 мл", "Чеснок — 2 головки", "Зира — 1 ст. ложка", "Соль Anis — 1½ ст. ложки (по вкусу)"]
    },
    steps: {
      uz: [
        "Guruchni yuvib, iliq tuzli suvda 30–40 daqiqa ivitib qo‘ying.",
        "Qizigan yog‘da go‘shtni qizartiring, piyozni, so‘ng somoncha to‘g‘ralgan sabzini qo‘shib qovuring.",
        "Suv, zira, sarimsoq va tuzni soling. Zirvakni past olovda 40–50 daqiqa qaynating va tatib ko‘ring: u biroz sho‘rroq bo‘lishi kerak, chunki guruch tuzni o‘ziga oladi.",
        "Guruchni tekis yoyib, ustidan 1–1,5 sm chiqquncha suv quying. Suv shimilgach, damlab, 25 daqiqa past olovda qoldiring."
      ],
      ru: [
        "Промойте рис и замочите в тёплой подсоленной воде на 30–40 минут.",
        "Обжарьте мясо в раскалённом масле, добавьте лук, затем морковь соломкой.",
        "Влейте воду, добавьте зиру, чеснок и соль. Варите зирвак на слабом огне 40–50 минут и попробуйте: он должен быть чуть солонее, рис заберёт соль на себя.",
        "Разровняйте рис, залейте водой на 1–1,5 см выше. Когда вода впитается, накройте и оставьте на слабом огне на 25 минут."
      ]
    }
  },
  {
    id: "noxat-shorva",
    image: "img/taom-shorva.webp", w: 543, h: 398,
    alt: { uz: "Non va no‘xat sho‘rva bilan dasturxon", ru: "Нохатшурва и лепёшка на дастархане" },
    title: { uz: "No‘xat sho‘rva va tandir non", ru: "Нохатшурва с тандырной лепёшкой" },
    time: { uz: "1 soat 40 daqiqa", ru: "1 ч 40 мин" },
    timeNote: { uz: "no‘xat kechasi ivitiladi", ru: "нут замачивается на ночь" },
    servings: { uz: "6 kishilik", ru: "6 порций" },
    product: "birinchi",
    ingredients: {
      uz: ["Mol go‘shti (qovurg‘a yoki son) — 500 g", "No‘xat — 300 g", "Kartoshka — 3 dona", "Sabzi — 2 dona", "Piyoz — 2 dona", "Pomidor — 2 dona", "Suv — 3 litr", "Anis osh tuzi — 1 osh qoshiq (ta’bga ko‘ra)", "Zira, qora murch, ko‘katlar"],
      ru: ["Говядина (рёбра или окорок) — 500 г", "Нут — 300 г", "Картофель — 3 шт.", "Морковь — 2 шт.", "Лук — 2 шт.", "Помидоры — 2 шт.", "Вода — 3 л", "Соль Anis — 1 ст. ложка (по вкусу)", "Зира, чёрный перец, зелень"]
    },
    steps: {
      uz: [
        "No‘xatni kechasi sovuq suvda ivitib qo‘ying, ertalab suvini to‘kib yuving.",
        "Go‘shtni katta bo‘laklarga bo‘ling, qozonda piyoz bilan qizartirib qovuring, so‘ng to‘g‘ralgan pomidorni qo‘shing.",
        "Suv va no‘xatni soling, ko‘pigini olib, past olovda 1 soat qaynating.",
        "Katta to‘g‘ralgan sabzi va kartoshkani, tuz va ziravorlarni qo‘shib, yana 25 daqiqa pishiring. Ko‘kat va issiq tandir non bilan torting."
      ],
      ru: [
        "Замочите нут в холодной воде на ночь, утром слейте воду и промойте.",
        "Нарежьте мясо крупными кусками, обжарьте в казане с луком, затем добавьте нарезанные помидоры.",
        "Залейте водой, добавьте нут, снимите пену и варите на слабом огне 1 час.",
        "Добавьте крупно нарезанные морковь и картофель, соль и специи, варите ещё 25 минут. Подавайте с зеленью и горячей лепёшкой."
      ]
    }
  },
  {
    id: "sabzavot-salati",
    image: "img/taom-salat.webp", w: 659, h: 885,
    alt: { uz: "Yangi sabzavot salatiga tuz sepilmoqda", ru: "Салат из свежих овощей посыпают солью" },
    title: { uz: "Yangi sabzavot salati", ru: "Салат из свежих овощей" },
    time: { uz: "15 daqiqa", ru: "15 мин" },
    servings: { uz: "4 kishilik", ru: "4 порции" },
    product: "oliy",
    ingredients: {
      uz: ["Pomidor — 4 dona", "Bodring — 3 dona", "Qizil piyoz — 1 dona", "Shivit va kashnich — bir bog‘dan", "O‘simlik yog‘i — 2 osh qoshiq", "Anis osh tuzi — ½ choy qoshiq", "Qora murch — ta’bga ko‘ra"],
      ru: ["Помидоры — 4 шт.", "Огурцы — 3 шт.", "Красный лук — 1 шт.", "Укроп и кинза — по пучку", "Растительное масло — 2 ст. ложки", "Соль Anis — ½ ч. ложки", "Чёрный перец — по вкусу"]
    },
    steps: {
      uz: [
        "Sabzavot va ko‘katlarni yaxshilab yuvib, quriting.",
        "Pomidor va bodringni bo‘laklang, piyozni yupqa halqa qilib to‘g‘rang va achchig‘i ketishi uchun 5 daqiqa sovuq suvda ushlab turing.",
        "Hammasini idishga solib, maydalangan ko‘katlarni qo‘shing.",
        "Tuzni dasturxonga tortishdan oldin seping — shunda sabzavot sharbat chiqarmaydi. Yog‘ va murch bilan aralashtiring."
      ],
      ru: [
        "Тщательно промойте и обсушите овощи и зелень.",
        "Нарежьте помидоры и огурцы, лук — тонкими кольцами; подержите лук 5 минут в холодной воде, чтобы ушла горечь.",
        "Сложите всё в миску, добавьте рубленую зелень.",
        "Посолите прямо перед подачей — так овощи не пустят сок. Заправьте маслом и перцем, перемешайте."
      ]
    }
  }
];
