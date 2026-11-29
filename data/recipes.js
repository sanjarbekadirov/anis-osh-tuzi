/* Retseptlar (UZ / RU). Tahrirlash uchun shu faylni o'zgartiring. */
window.RECIPES = [
  {
    id: "noxat-shorva",
    image: "img/woman.webp", w: 820, h: 764,
    alt: { uz: "Non va no'xat sho'rva bilan dasturxon", ru: "Нохатшурва и лепёшка на дастархане" },
    title: { uz: "No'xat sho'rva va tandir non", ru: "Нохатшурва с тандырной лепёшкой" },
    time: { uz: "1 soat 40 daqiqa", ru: "1 ч 40 мин" },
    timeNote: { uz: "no'xat kechasi ivitiladi", ru: "нут замачивается на ночь" },
    servings: { uz: "6 kishilik", ru: "6 порций" },
    product: "birinchi",
    ingredients: {
      uz: ["Mol go'shti (qovurg'a yoki son) — 500 g", "No'xat — 300 g", "Kartoshka — 3 dona", "Sabzi — 2 dona", "Piyoz — 2 dona", "Pomidor — 2 dona", "Suv — 3 litr", "Anis osh tuzi — 1 osh qoshiq (ta'bga ko'ra)", "Zira, qora murch, ko'katlar"],
      ru: ["Говядина (рёбра или окорок) — 500 г", "Нут — 300 г", "Картофель — 3 шт.", "Морковь — 2 шт.", "Лук — 2 шт.", "Помидоры — 2 шт.", "Вода — 3 л", "Соль Anis — 1 ст. ложка (по вкусу)", "Зира, чёрный перец, зелень"]
    },
    steps: {
      uz: [
        "No'xatni kechasi sovuq suvda ivitib qo'ying, ertalab suvini to'kib yuving.",
        "Go'shtni katta bo'laklarga bo'ling, qozonda piyoz bilan qizartirib qovuring, so'ng to'g'ralgan pomidorni qo'shing.",
        "Suv va no'xatni soling, ko'pigini olib, past olovda 1 soat qaynating.",
        "Katta to'g'ralgan sabzi va kartoshkani, tuz va ziravorlarni qo'shib, yana 25 daqiqa pishiring. Ko'kat va issiq tandir non bilan torting."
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
    image: "img/salad.webp", w: 900, h: 767,
    alt: { uz: "Yangi sabzavot salatiga tuz sepilmoqda", ru: "Салат из свежих овощей посыпают солью" },
    title: { uz: "Yangi sabzavot salati", ru: "Салат из свежих овощей" },
    time: { uz: "15 daqiqa", ru: "15 мин" },
    servings: { uz: "4 kishilik", ru: "4 порции" },
    product: "oliy",
    ingredients: {
      uz: ["Pomidor — 4 dona", "Bodring — 3 dona", "Qizil piyoz — 1 dona", "Shivit va kashnich — bir bog'dan", "O'simlik yog'i — 2 osh qoshiq", "Anis osh tuzi — ½ choy qoshiq", "Qora murch — ta'bga ko'ra"],
      ru: ["Помидоры — 4 шт.", "Огурцы — 3 шт.", "Красный лук — 1 шт.", "Укроп и кинза — по пучку", "Растительное масло — 2 ст. ложки", "Соль Anis — ½ ч. ложки", "Чёрный перец — по вкусу"]
    },
    steps: {
      uz: [
        "Sabzavot va ko'katlarni yaxshilab yuvib, quriting.",
        "Pomidor va bodringni bo'laklang, piyozni yupqa halqa qilib to'g'rang va achchig'i ketishi uchun 5 daqiqa sovuq suvda ushlab turing.",
        "Hammasini idishga solib, maydalangan ko'katlarni qo'shing.",
        "Tuzni dasturxonga tortishdan oldin seping — shunda sabzavot sharbat chiqarmaydi. Yog' va murch bilan aralashtiring."
      ],
      ru: [
        "Тщательно промойте и обсушите овощи и зелень.",
        "Нарежьте помидоры и огурцы, лук — тонкими кольцами; подержите лук 5 минут в холодной воде, чтобы ушла горечь.",
        "Сложите всё в миску, добавьте рубленую зелень.",
        "Посолите прямо перед подачей — так овощи не пустят сок. Заправьте маслом и перцем, перемешайте."
      ]
    }
  },
  {
    id: "tuzlama",
    image: "img/blue.webp", w: 900, h: 838,
    alt: { uz: "Sabzavotlar va Anis paketi oshxona stolida", ru: "Овощи и пачка Anis на кухонном столе" },
    title: { uz: "Qishga tuzlama", ru: "Соленья на зиму" },
    time: { uz: "1 soat", ru: "1 час" },
    timeNote: { uz: "3–4 haftada tayyor bo'ladi", ru: "готовы через 3–4 недели" },
    servings: { uz: "3 litrli 1 banka", ru: "1 банка 3 л" },
    product: "birinchi",
    ingredients: {
      uz: ["Mayda bodring — 1,6 kg", "Sarimsoq — 5 tish", "Shivit soyabonlari — 3 dona", "Olcha yoki smorodina bargi — 4 dona", "Qora murch (no'xat) — 8 dona", "Suv — 1,5 litr", "Anis osh tuzi — 75 g (3 osh qoshiq)"],
      ru: ["Мелкие огурцы — 1,6 кг", "Чеснок — 5 зубчиков", "Зонтики укропа — 3 шт.", "Листья вишни или смородины — 4 шт.", "Чёрный перец горошком — 8 шт.", "Вода — 1,5 л", "Соль Anis — 75 г (3 ст. ложки)"]
    },
    steps: {
      uz: [
        "Bodringni yuvib, qattiq bo'lishi uchun 3–4 soat sovuq suvda ivitib qo'ying.",
        "Bankani sterillang. Tagiga sarimsoq, shivit, barglar va murchni solib, bodringni zich tering.",
        "Suvga tuzni solib qaynating va issiq namakobni bankaga to'ldirib quying, 10 daqiqa qoldiring.",
        "Namakobni qozonga qaytarib yana qaynating, bankaga quyib, qopqog'ini yoping. Teskari o'girib, sovuguncha o'rab qo'ying, so'ng salqin joyda saqlang."
      ],
      ru: [
        "Промойте огурцы и замочите в холодной воде на 3–4 часа, чтобы они были хрустящими.",
        "Простерилизуйте банку. На дно положите чеснок, укроп, листья и перец, плотно уложите огурцы.",
        "Вскипятите воду с солью, залейте горячий рассол в банку и оставьте на 10 минут.",
        "Слейте рассол, снова доведите до кипения, залейте и закатайте. Переверните, укутайте до остывания и храните в прохладном месте."
      ]
    }
  }
];
