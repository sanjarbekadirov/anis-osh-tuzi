/*
 * Umumiy qism: header, footer, dialoglar va toast har bir sahifaga shu yerdan qo'yiladi.
 * Menyuni o'zgartirish uchun faqat shu faylni tahrirlang.
 * Sahifa o'zini <body data-page="..."> orqali bildiradi (faol menyu bandi uchun).
 */
(function () {
  "use strict";
  if (document.getElementById("hdr")) return; // tools/build.py oldindan yozib qo'ygan
  var page = document.body.getAttribute("data-page") || "home";

  var MAIN = [
    ["products", "mahsulotlar.html", "nav.products"],
    ["quality", "sifat.html", "nav.quality"],
    ["recipes", "retseptlar.html", "nav.recipes"],
    ["partner", "hamkorlik.html", "nav.partner"],
    ["where", "qayerdan-olish.html", "nav.where"]
  ];
  var UTIL = [
    ["about", "biz-haqimizda.html", "nav.about"],
    ["contact", "aloqa.html", "nav.contact"]
  ];
  var ACTIVE = { oliy: "products", birinchi: "products" };
  var active = ACTIVE[page] || page;

  function link(item, extra) {
    var cur = item[0] === active ? ' aria-current="page"' : "";
    return '<a href="' + item[1] + '"' + cur + (extra || "") + ' data-i18n="' + item[2] + '"></a>';
  }
  var LANG = '<div class="lang" role="group" data-i18n-aria="lang.label" aria-label="Til">' +
    '<button type="button" data-lang="uz" aria-pressed="true" lang="uz">UZ</button>' +
    '<button type="button" data-lang="ru" aria-pressed="false" lang="ru">RU</button></div>';
  var CLOSE = '<button class="dlg-close" type="button" aria-label="Yopish"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';

  var header =
    '<a class="skip" href="#main" data-i18n="skip"></a>' +
    '<header class="hdr" id="hdr">' +
      '<div class="hdr-util band"><div class="in">' +
        '<nav class="util-nav" data-i18n-aria="nav.label">' + UTIL.map(function (i) { return link(i); }).join("") + '</nav>' +
        '<a class="hdr-phone" id="hdrPhone" hidden></a>' + LANG +
      '</div></div>' +
      '<div class="hdr-main band"><div class="in">' +
        '<a class="logo" href="index.html" data-i18n-aria="logo.home"><img src="img/logo.webp" alt="Anis osh tuzi" width="102" height="34"></a>' +
        '<button class="menu-btn" type="button" id="menuBtn" aria-expanded="false" aria-controls="nav" data-i18n-aria="menu.open"><span></span></button>' +
        '<nav class="nav" id="nav" data-i18n-aria="nav.label">' +
          MAIN.map(function (i) { return link(i); }).join("") +
          UTIL.map(function (i) { return link(i, ' class="m-only"'); }).join("") +
          '<div class="m-only m-lang">' + LANG + '</div>' +
        '</nav>' +
        '<a class="btn btn-primary hdr-cta" href="hamkorlik.html#ariza" data-i18n="hdr.cta"></a>' +
      '</div></div>' +
    '</header>';

  var dialogs =
    '<div class="toast" id="toast" role="status" aria-live="polite"></div>' +
    '<dialog class="dlg modal" id="recipe" aria-labelledby="recipeTitle"><div class="dlg-in"><div class="dlg-top"><h2 class="dlg-title" id="recipeTitle"></h2>' + CLOSE + '</div><div class="dlg-body"></div></div></dialog>' +
    '<dialog class="dlg modal cert-view" id="certView" aria-labelledby="certViewTitle"><div class="dlg-in"><div class="dlg-top"><h2 class="dlg-title" id="certViewTitle"></h2>' + CLOSE + '</div><div class="dlg-body"></div><div class="dlg-foot"></div></div></dialog>' +
    '<dialog class="dlg modal reel-view" id="reelView" aria-labelledby="reelTitle"><div class="dlg-in"><div class="dlg-top"><h2 class="dlg-title" id="reelTitle"></h2>' + CLOSE + '</div><div class="dlg-body"></div></div></dialog>' +
    '<dialog class="dlg drawer" id="specs" aria-labelledby="specsTitle"><div class="dlg-in"><div class="dlg-top"><h2 class="dlg-title" id="specsTitle"></h2>' + CLOSE + '</div><div class="dlg-body"></div><div class="dlg-foot"><button class="btn btn-primary" type="button" data-quote></button></div></div></dialog>';

  function col(titleKey, items) {
    return '<div><h4 data-i18n="' + titleKey + '"></h4><ul>' + items.map(function (i) {
      return '<li><a href="' + i[0] + '" data-i18n="' + i[1] + '"></a></li>';
    }).join("") + '</ul></div>';
  }
  var footer =
    '<footer class="ftr dark band"><div class="in">' +
      '<div class="top">' +
        '<div><img class="inv" src="img/logo-oq.webp" alt="Anis osh tuzi" width="120" height="40" loading="lazy" decoding="async"><p class="slogan" data-i18n="ftr.slogan"></p></div>' +
        col("ftr.company", [["biz-haqimizda.html", "nav.about"], ["sifat.html", "nav.quality"], ["retseptlar.html", "nav.recipes"]]) +
        col("ftr.products", [["oliy-nav.html", "grade.oliy"], ["birinchi-nav.html", "grade.birinchi"], ["mahsulotlar.html", "nav.products"]]) +
        col("ftr.partners", [["hamkorlik.html", "nav.partner"], ["qayerdan-olish.html", "nav.where"], ["aloqa.html", "nav.contact"]]) +
        '<div><div id="ftrContact"><h4 data-i18n="ftr.contact"></h4><ul></ul></div>' +
        '<div id="ftrSocial"><h4 data-i18n="ftr.social"></h4><ul></ul></div></div>' +
      '</div>' +
      '<div class="bottom"><span id="legal"></span></div>' +
    '</div></footer>';

  document.body.insertAdjacentHTML("afterbegin", header);
  var main = document.getElementById("main");
  (main || document.body.lastElementChild).insertAdjacentHTML("afterend", dialogs + footer);
})();
