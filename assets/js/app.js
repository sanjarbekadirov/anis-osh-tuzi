/* Anis osh tuzi — sahifa mantiqi. Kontent: data/site-config.js, data/recipes.js; matnlar: assets/js/i18n.js */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var DICT = window.I18N || {};
  var RECIPES = window.RECIPES || [];
  var LANGS = ["uz", "ru"];
  var lang = "uz";
  var renderers = [];

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function t(key, vars) {
    var v = (DICT[lang] && DICT[lang][key]);
    if (v == null) v = DICT.uz && DICT.uz[key];
    if (v == null) return "";
    if (vars && typeof v === "string") v = v.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ""; });
    return v;
  }
  // Ikki tilli qiymat: {uz, ru} yoki oddiy satr
  function L(v) {
    if (v == null) return "";
    if (typeof v === "string") return v.trim();
    return String(v[lang] || v.uz || "").trim();
  }
  function get(path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, CFG); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }
  function telHref(p) { var d = (p || "").replace(/[^\d+]/g, ""); return d.length >= 9 ? "tel:" + d : ""; }
  function onRender(fn) { renderers.push(fn); }
  window.ANIS = { telHref: telHref, t: t, L: L, cfg: CFG, el: el, onRender: onRender, lang: function () { return lang; } };

  /* ---------- i18n ---------- */
  function applyStatic() {
    $$("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    $$("[data-i18n-html]").forEach(function (n) { n.innerHTML = t(n.getAttribute("data-i18n-html")); });
    $$("[data-i18n-alt]").forEach(function (n) { n.alt = t(n.getAttribute("data-i18n-alt")); });
    $$("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria"))); });
    $$("[data-i18n-ph]").forEach(function (n) { n.setAttribute("placeholder", t(n.getAttribute("data-i18n-ph"))); });
    $$("[data-cfg]").forEach(function (n) {
      var v = L(get(n.getAttribute("data-cfg")));
      n.textContent = v; n.hidden = !v;
    });
    document.documentElement.lang = lang;
    var page = document.body.getAttribute("data-page") || "home";
    document.title = t("meta." + page + ".title") || t("meta.title");
    if (page === "home") { var md = $('meta[name="description"]'); if (md) md.setAttribute("content", t("meta.desc")); }
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
  }
  function setLang(l, save) {
    lang = LANGS.indexOf(l) >= 0 ? l : "uz";
    if (save) { try { localStorage.setItem("anis-lang", lang); } catch (e) {} }
    applyStatic();
    renderers.forEach(function (fn) { fn(lang); });
  }
  function initialLang() {
    var q = (location.search.match(/[?&]lang=(uz|ru)/) || [])[1];
    if (q) { try { localStorage.setItem("anis-lang", q); } catch (e) {} return q; }
    try { var s = localStorage.getItem("anis-lang"); if (s) return s; } catch (e) {}
    return "uz";
  }
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); }); });

  /* ---------- header menu ---------- */
  (function () {
    var h = $("#hdr"), b = $("#menuBtn");
    function close(focus) { h.classList.remove("open"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", t("menu.open")); if (focus) b.focus(); }
    b.addEventListener("click", function () {
      var o = h.classList.toggle("open");
      b.setAttribute("aria-expanded", String(o)); b.setAttribute("aria-label", t(o ? "menu.close" : "menu.open"));
    });
    $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { close(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && h.classList.contains("open")) close(true); });
  })();

  /* ---------- marquee ---------- */
  onRender(function () {
    var m = $("#marq"); if (!m) return;
    m.textContent = "";
    var items = t("marquee") || [];
    for (var i = 0; i < 2; i++) items.forEach(function (w) { m.appendChild(el("span", { text: w })); });
  });

  /* ---------- certificates ---------- */
  // Sertifikat sahifaning o'zida, katta ko'rinishda ochiladi (dialog.js yopish/ESC/fonni boshqaradi)
  function openCert(src, alt, title, sub, o, from) {
    var dlg = $("#certView"); if (!dlg || !window.ANIS.dialog) return;
    dlg.querySelector(".dlg-title").textContent = title;
    dlg.querySelector(".dlg-close").setAttribute("aria-label", t("close"));
    var body = dlg.querySelector(".dlg-body"); body.textContent = "";
    var big = el("img", { src: src, alt: alt, width: 1500, height: 2121, decoding: "async", title: t("cert.zoom") });
    big.addEventListener("click", function () { big.classList.toggle("zoomed"); });
    body.appendChild(big);
    var foot = dlg.querySelector(".dlg-foot"); foot.textContent = "";
    if (sub) foot.appendChild(el("span", { "class": "cv-sub", text: sub }));
    var acts = el("span", { "class": "cert-links" });
    if (safeUrl(o.verify)) acts.appendChild(el("a", { href: o.verify, target: "_blank", rel: "noopener", text: t("cert.verify") }));
    if (o.pdf) acts.appendChild(el("a", { href: o.pdf, download: "", text: t("cert.download") }));
    if (acts.children.length) foot.appendChild(acts);
    window.ANIS.dialog.open(dlg, from);
  }
  onRender(function () {
    var box = $("#certs"); if (!box) return;
    box.textContent = "";
    var c = CFG.certificates || {};
    function card(img, alt, title, sub, o) {
      o = o || {};
      var size = o.size || [420, 594];
      var pic = el("img", { src: img, alt: alt, width: size[0], height: size[1], loading: "lazy", decoding: "async" });
      var links = [];
      if (safeUrl(o.verify)) links.push(el("a", { href: o.verify, target: "_blank", rel: "noopener", text: t("cert.verify") }));
      var opener = el("button", { type: "button", "class": "cert-pic", "aria-haspopup": "dialog", "aria-controls": "certView", "aria-label": title + " — " + t("cert.open") }, [pic]);
      opener.addEventListener("click", function () { openCert(o.large || img, alt, title, sub, o, opener); });
      return el("figure", { "class": "cert cert-img" }, [
        opener,
        el("figcaption", null, [
          el("b", { text: title }), sub ? el("small", { text: sub }) : null,
          links.length ? el("span", { "class": "cert-links" }, links) : null
        ])
      ]);
    }
    var count = 0;
    if (c.halal && c.halal.image) {
      box.appendChild(card(c.halal.image, t("cert.halalAlt"), t("cert.halal"),
        [c.halal.issuer, c.halal.number ? "№ " + c.halal.number : "", L(c.halal.validUntil)].filter(Boolean).join(" · "),
        { size: c.halal.imageSize, large: c.halal.imageLarge, pdf: c.halal.pdf, verify: c.halal.verifyUrl }));
      count++;
    }
    var q = c.quality || {};
    if ((q.number || "").trim()) {
      var sub = [q.standard, "№ " + q.number, L(q.validUntil)].filter(Boolean).join(" · ");
      if (q.image) box.appendChild(card(q.image, t("cert.qualityAlt"), t("cert.quality"), sub));
      else box.appendChild(el("div", { "class": "cert" }, [
        el("div", { "class": "ico", "aria-hidden": "true", html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7zM14 3v5h5"/></svg>' }),
        el("b", { text: t("cert.quality") }), el("small", { text: sub })
      ]));
      count++;
    }
    box.classList.toggle("one", count < 2);
  });

  function mapUrl(q) { return "https://yandex.uz/maps/?text=" + encodeURIComponent(q); }

  /* ---------- qayerdan olish: olti burchakli xarita ---------- */
  var currentRegion = null, wide = matchMedia("(min-width:760px)");
  function storesFor(id) { return (CFG.stores || []).filter(function (s) { return s.region === id && L(s.name); }); }
  function svg(tag, attrs, kids) { var n = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); }); (kids || []).forEach(function (c) { n.appendChild(c); }); return n; }
  function twoLines(name) {
    if (name.length <= 11) return [name];
    var sp = name.indexOf(" "); if (sp > 1) return [name.slice(0, sp), name.slice(sp + 1)];
    var cut = { "Qoraqalpog‘iston": 7, "Qashqadaryo": 6, "Surxondaryo": 6, "Каракалпакстан": 7, "Кашкадарья": 5, "Сурхандарья": 6 }[name] || Math.ceil(name.length / 2);
    return [name.slice(0, cut) + "-", name.slice(cut)];
  }
  function renderStores() {
    var reg = (CFG.regions || []).filter(function (r) { return r.id === currentRegion; })[0], box = $("#storePanel");
    if (!box || !reg) return;
    var list = storesFor(currentRegion), c = CFG.contacts || {};
    box.textContent = "";
    box.appendChild(el("h3", { text: L(reg) }));
    list.forEach(function (s) {
      var tel = telHref(s.phone);
      box.appendChild(el("div", { "class": "store" }, [
        el("b", { text: L(s.name) }), L(s.address) ? el("p", { text: L(s.address) }) : null,
        el("p", { "class": "store-links" }, [
          tel ? el("a", { href: tel, text: s.phone }) : null,
          s.mapQuery ? el("a", { href: mapUrl(s.mapQuery), target: "_blank", rel: "noopener", text: t("m.map") }) : null
        ])
      ]));
    });
    if (!list.some(function (s) { return !s.home; })) {
      if (!list.length) box.appendChild(el("p", { "class": "store-empty", text: t("m.empty") }));
      box.appendChild(el("div", { "class": "ctas" }, [
        el("a", { "class": "btn btn-primary", href: "hamkorlik.html?region=" + reg.id + "#ariza", text: t("m.dealer") }),
        !list.length && telHref(c.phone) ? el("a", { "class": "btn btn-outline", href: telHref(c.phone), text: c.phone }) : null
      ]));
    }
  }
  function renderMap() {
    var box = $("#regions"); if (!box) return;
    var regions = CFG.regions || [], big = wide.matches, R = 50, H = Math.sqrt(3) * R;
    if (!currentRegion) currentRegion = (location.search.match(/[?&]region=([a-z-]+)/) || [])[1] || "sirdaryo";
    if (!regions.some(function (r) { return r.id === currentRegion; })) currentRegion = regions[0].id;
    var cols = big ? 9 : 3, rows = big ? 3.5 : 5, W = (cols - 1) * 1.5 * R + 2 * R + 8, h = (big ? rows : rows + .5) * H + 8;
    var root = svg("svg", { viewBox: "0 0 " + W.toFixed(0) + " " + h.toFixed(0), "class": "hexmap" });
    regions.forEach(function (r, i) {
      var x = big ? r.hex[0] : i % 3, y = big ? r.hex[1] + 1 : Math.floor(i / 3);
      if (!big && i === regions.length - 1 && regions.length % 3 === 2) x = 1;
      var cx = R + 4 + x * 1.5 * R, cy = H * (y + (x % 2 ? .5 : 0)) + H / 2 + 4, pts = [];
      for (var k = 0; k < 6; k++) pts.push((cx + Math.cos(k * Math.PI / 3) * (R - 2)).toFixed(1) + "," + (cy + Math.sin(k * Math.PI / 3) * (R - 2)).toFixed(1));
      var lines = twoLines(L(r)), has = storesFor(r.id).length;
      var g = svg("g", { "class": "hx" + (has ? " has" : ""), tabindex: "0", role: "button", "aria-label": L(r), "aria-pressed": String(r.id === currentRegion), style: "--i:" + i }, [svg("polygon", { points: pts.join(" ") })]);
      lines.forEach(function (ln, j) { var tx = svg("text", { x: cx.toFixed(1), y: (cy + 4.5 + (j - (lines.length - 1) / 2) * 15).toFixed(1) }); tx.textContent = ln; g.appendChild(tx); });
      function pick() { currentRegion = r.id; $$(".hx", root).forEach(function (n) { n.setAttribute("aria-pressed", String(n === g)); }); renderStores(); }
      g.addEventListener("click", pick);
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      root.appendChild(g);
    });
    box.textContent = ""; box.appendChild(root); renderStores();
  }
  onRender(renderMap);
  if (wide.addEventListener) wide.addEventListener("change", renderMap);

  /* ---------- hamkorlik formasi: viloyatlar ---------- */
  onRender(function () {
    var sel = $("#p-region"); if (!sel) return;
    var prev = sel.value || (location.search.match(/[?&]region=([a-z-]+)/) || [])[1] || "toshkent-sh";
    sel.textContent = "";
    (CFG.regions || []).forEach(function (r) { sel.appendChild(el("option", { value: r.id, text: L(r) })); });
    sel.value = prev;
    if (sel.selectedIndex < 0) sel.selectedIndex = 0;
  });

  /* ---------- partner terms ---------- */
  onRender(function () {
    var ul = $("#terms"); if (!ul) return;
    ul.textContent = "";
    ((CFG.b2b || {}).terms || []).forEach(function (x) {
      var lab = L(x.label), val = L(x.value);
      if (!lab) return;
      ul.appendChild(el("li", null, [el("b", { text: lab }), val ? el("span", { text: " — " + val }) : null]));
    });
    ul.hidden = !ul.children.length;
  });

  /* ---------- footer, telefonlar, ijtimoiy tarmoqlar ---------- */
  function phones() { var c = CFG.contacts || {}; return [c.phone, c.phone2].filter(function (p) { return telHref(p); }); }
  function socials() { var c = CFG.contacts || {}; return [["Instagram", c.instagram], ["Telegram", c.telegram], ["YouTube", c.youtube], ["Facebook", c.facebook]].filter(function (p) { return safeUrl(p[1]); }); }
  function ext(p, arrow) { return el("a", { href: p[1], target: "_blank", rel: "noopener", text: p[0] + (arrow ? " →" : "") }); }
  onRender(function () {
    var c = CFG.contacts || {}, ul = $("#ftrContact ul"); ul.textContent = "";
    phones().forEach(function (p) { ul.appendChild(el("li", null, [el("a", { href: telHref(p), text: p })])); });
    if (L(c.address)) ul.appendChild(el("li", { "class": "ftr-addr", text: L(c.address) }));
    if (L(c.hours)) ul.appendChild(el("li", { text: L(c.hours) }));
    $("#ftrContact").hidden = !ul.children.length;
    var so = $("#ftrSocial ul"); so.textContent = "";
    socials().forEach(function (p) { so.appendChild(el("li", null, [ext(p)])); });
    $("#ftrSocial").hidden = !so.children.length;
    var co = CFG.company || {};
    $("#legal").textContent = "© " + new Date().getFullYear() + " " + (lang === "ru" ? (co.legalNameRu || co.legalName) : co.legalName);
    var a = $("#hdrPhone"); if (a) { a.hidden = !phones().length; if (phones()[0]) { a.href = telHref(phones()[0]); a.textContent = phones()[0]; } }
    $$("[data-phones]").forEach(function (n) { n.textContent = ""; phones().forEach(function (p) { n.appendChild(el("a", { href: telHref(p), text: p })); }); n.hidden = !phones().length; });
  });

  /* ---------- kontakt kartochkalari (aloqa, kompaniya sahifalari) ---------- */
  onRender(function () {
    var box = $("#contactCards"); if (!box) return;
    var c = CFG.contacts || {}, co = CFG.company || {}, short = box.getAttribute("data-mode") === "short";
    box.textContent = "";
    function card(title, kids) { kids = kids.filter(Boolean); if (kids.length) box.appendChild(el("div", { "class": "c-card" }, [el("h3", { text: title })].concat(kids))); }
    function place(addr, q) { return [L(addr) ? el("p", { text: L(addr) }) : null, L(addr) && q ? el("a", { href: mapUrl(q), target: "_blank", rel: "noopener", text: t("m.map") + " →" }) : null]; }
    if (!short) card(t("c.phone"), phones().map(function (p) { return el("a", { "class": "big", href: telHref(p), text: p }); }));
    card(t("c.factory"), place(c.address, c.mapQuery));
    card(t("c.warehouse"), place(c.warehouse, c.warehouseMapQuery));
    if (!short) card(t("c.social"), socials().map(function (p) { return ext(p, true); }));
    card(t("c.hours"), [L(c.hours) ? el("p", { text: L(c.hours) }) : null]);
    if (!short) card(t("c.legal"), [el("p", { text: lang === "ru" ? (co.legalNameRu || co.legalName) : co.legalName })]);
  });

  /* ---------- brend tarixi ---------- */
  onRender(function () {
    var box = $("#timeline"); if (!box) return;
    box.textContent = "";
    (CFG.timeline || []).forEach(function (x) {
      box.appendChild(el("li", null, [el("span", { "class": "tl-y", text: L(x.year) }), el("h3", { text: L(x.t) }), el("p", { text: L(x.d) })]));
    });
  });

  /* ---------- stats (raqamlar) ---------- */
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); }
  onRender(function () {
    $$("[data-stats]").forEach(function (box) {
      var list = (CFG.stats || []).filter(function (x) { return x && x.value != null && L(x.label); });
      var sec = box.closest("section") || box;
      sec.hidden = !list.length;
      box.textContent = "";
      list.forEach(function (x) {
        var num = el("span", { "class": "stat-n", "data-to": x.value, text: box.dataset.done ? fmt(x.value) : "0" });
        box.appendChild(el("div", { "class": "stat" }, [
          el("p", { "class": "stat-v" }, [num, x.suffix ? el("span", { "class": "stat-s", text: x.suffix }) : null]),
          el("p", { "class": "stat-l", text: L(x.label) })
        ]));
      });
      if (box.dataset.done) return;
      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function run() {
        box.dataset.done = "1";
        $$(".stat-n", box).forEach(function (n) {
          var to = +n.getAttribute("data-to");
          if (reduce) { n.textContent = fmt(to); return; }
          var t0 = null;
          function step(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1400); n.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); }
          requestAnimationFrame(step);
        });
      }
      if (!("IntersectionObserver" in window)) return run();
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); run(); } }, { threshold: .3 });
      io.observe(box);
    });
  });

  /* ---------- video (zavod) ---------- */
  onRender(function () {
    var v = CFG.video || {};
    $$("[data-video]").forEach(function (box) {
      if (box.dataset.ready) return; box.dataset.ready = "1";
      var bg = box.hasAttribute("data-bg");
      var src = bg ? v.bg : v.full, poster = bg ? (v.bgPoster || v.poster) : v.poster;
      var yt = !bg && /^[\w-]{11}$/.test(v.youtube || "") ? v.youtube : "";
      if (yt) {
        // YouTube faqat «play» bosilganda yuklanadi (sahifa yengil qoladi, cookie'siz rejim)
        var btn = el("button", { type: "button", "class": "yt-facade", "aria-label": t("video.play") }, [
          el("img", { src: poster || ("https://i.ytimg.com/vi/" + yt + "/hqdefault.jpg"), alt: "", width: 1600, height: 900, loading: "lazy", decoding: "async" }),
          el("span", { "class": "yt-play", "aria-hidden": "true", html: '<svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6c5.3 1.4 26.5 1.4 26.5 1.4s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#AE195F"/><path d="M45 24 27 14v20z" fill="#fff"/></svg>' })
        ]);
        btn.addEventListener("click", function () {
          var f = el("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + yt + "?autoplay=1&rel=0&playsinline=1&hl=" + lang,
            title: t("home.video"), allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "",
            referrerpolicy: "strict-origin-when-cross-origin"
          });
          box.textContent = ""; box.appendChild(f); f.focus();
        });
        box.appendChild(btn);
        return;
      }
      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      var saveData = !!(navigator.connection && navigator.connection.saveData);
      if (src && !(bg && (reduce || saveData))) {
        var vid = el("video", { poster: poster || null, playsinline: "", preload: bg ? "auto" : "none" });
        if (bg) { vid.muted = true; vid.loop = true; vid.autoplay = true; vid.setAttribute("muted", ""); vid.setAttribute("autoplay", ""); vid.setAttribute("loop", ""); vid.setAttribute("aria-hidden", "true"); }
        else { vid.controls = true; vid.setAttribute("aria-label", t("home.video")); }
        vid.appendChild(el("source", { src: src, type: "video/mp4" }));
        box.appendChild(vid);
        if (bg) { var pr = vid.play && vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
      } else if (poster) {
        box.appendChild(el("img", { src: poster, alt: bg ? "" : t("home.video"), decoding: "async", width: 1600, height: 900 }));
      }
    });
  });

  /* ---------- boot (other modules register renderers before this runs) ---------- */
  document.addEventListener("DOMContentLoaded", function () { setLang(initialLang(), false); });
})();
