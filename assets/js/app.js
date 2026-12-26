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
  window.ANIS = { t: t, L: L, cfg: CFG, el: el, onRender: onRender, lang: function () { return lang; } };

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

  /* ---------- where to buy ---------- */
  var currentRegion = null;
  function storesFor(id) { return (CFG.stores || []).filter(function (s) { return s.region === id && (s.name || "").trim(); }); }
  function renderStores() {
    var reg = (CFG.regions || []).filter(function (r) { return r.id === currentRegion; })[0];
    $("#regionName").textContent = reg ? L(reg) : "";
    var ul = $("#storeList"); ul.textContent = "";
    var list = storesFor(currentRegion);
    list.forEach(function (s) {
      var tel = telHref(s.phone);
      ul.appendChild(el("li", null, [
        el("span", { text: s.name }),
        el("span", { "class": "addr" }, [L(s.address), tel ? " · " : "", tel ? el("a", { href: tel, text: s.phone }) : null])
      ]));
    });
    ul.hidden = !list.length;
    $("#storeEmpty").hidden = !!list.length;
  }
  onRender(function () {
    var box = $("#regions"); if (!box) return;
    var regions = CFG.regions || [];
    if (!currentRegion) {
      var withStores = regions.filter(function (r) { return storesFor(r.id).length; })[0];
      currentRegion = (withStores || regions[0] || {}).id;
    }
    box.textContent = "";
    regions.forEach(function (r) {
      var n = storesFor(r.id).length;
      var b = el("button", { type: "button", "aria-pressed": String(r.id === currentRegion) }, [L(r), n ? el("span", { "class": "cnt", text: String(n) }) : null]);
      b.addEventListener("click", function () {
        currentRegion = r.id;
        $$("#regions button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        renderStores();
      });
      box.appendChild(b);
    });
    renderStores();
    var c = CFG.contacts || {}, tg = safeUrl(c.telegramLocator) || safeUrl(c.telegram), a = $("#whereTg");
    if (a) { a.hidden = !tg; if (tg) a.href = tg; }
  });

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

  /* ---------- footer ---------- */
  onRender(function () {
    var c = CFG.contacts || {};
    var ul = $("#ftrContact ul"); ul.textContent = "";
    var tel = telHref(c.phone);
    if (tel) ul.appendChild(el("li", null, [el("a", { href: tel, text: c.phone })]));
    var addr = L(c.address);
    if (addr) ul.appendChild(el("li", { text: addr + ((c.house || "").trim() ? ", " + t("ftr.house", { n: c.house.trim() }) : "") }));
    var hrs = L(c.hours); if (hrs) ul.appendChild(el("li", { text: hrs }));
    $("#ftrContact").hidden = !ul.children.length;

    var so = $("#ftrSocial ul"); so.textContent = "";
    [["Instagram", c.instagram], ["Telegram", c.telegram]].forEach(function (p) {
      var u = safeUrl(p[1]); if (u) so.appendChild(el("li", null, [el("a", { href: u, target: "_blank", rel: "noopener", text: p[0] })]));
    });
    $("#ftrSocial").hidden = !so.children.length;
    var co = CFG.company || {};
    $("#legal").textContent = "© " + new Date().getFullYear() + " " + (lang === "ru" ? (co.legalNameRu || co.legalName) : co.legalName);
  });

  /* ---------- header phone ---------- */
  onRender(function () {
    var a = $("#hdrPhone"), c = CFG.contacts || {}, tel = telHref(c.phone);
    if (!a) return;
    a.hidden = !tel; if (tel) { a.href = tel; a.textContent = c.phone; }
  });

  /* ---------- contact cards (aloqa, kompaniya sahifalari) ---------- */
  onRender(function () {
    var box = $("#contactCards"); if (!box) return;
    var c = CFG.contacts || {}, co = CFG.company || {}, short = box.getAttribute("data-mode") === "short";
    box.textContent = "";
    function card(title, kids) { kids = kids.filter(Boolean); if (!kids.length) return; box.appendChild(el("div", { "class": "c-card" }, [el("h3", { text: title })].concat(kids))); }
    var addr = L(c.address) + ((c.house || "").trim() ? ", " + t("ftr.house", { n: c.house.trim() }) : "");
    var map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((c.house ? "Hamkorlik " + c.house + ", " : "Hamkorlik ko'chasi, ") + "Yangiyer, Uzbekistan");
    card(t("c.address"), [addr ? el("p", { text: addr }) : null, addr ? el("a", { href: map, target: "_blank", rel: "noopener", text: t("c.map") + " →" }) : null]);
    card(t("c.legal"), [el("p", { text: lang === "ru" ? (co.legalNameRu || co.legalName) : co.legalName })]);
    if (short) return;
    var tel = telHref(c.phone);
    card(t("c.phone"), [tel ? el("a", { "class": "big", href: tel, text: c.phone }) : null]);
    card(t("c.hours"), [L(c.hours) ? el("p", { text: L(c.hours) }) : null]);
    card(t("c.social"), [["Instagram", c.instagram], ["Telegram", c.telegram]].map(function (p) {
      var u = safeUrl(p[1]); return u ? el("a", { href: u, target: "_blank", rel: "noopener", text: p[0] + " →" }) : null;
    }));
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

  /* ---------- crystal canvas ---------- */
  (function () {
    var cv = $("#crystals"); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var W, H, parts = [], mouse = { x: -999, y: -999 };
    function size() { var r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
    function make() { parts = []; var n = Math.min(140, Math.round(W * H / 9000)); for (var i = 0; i < n; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: 1.5 + Math.random() * Math.random() * 7, a: Math.random() * 6.28, va: (Math.random() - .5) * .008, vy: .15 + Math.random() * .35, vx: 0, o: .06 + Math.random() * .16, pink: Math.random() < .45 }); }
    function draw(p) { ctx.beginPath(); for (var k = 0; k < 5; k++) { var a = p.a + k * 1.2566; ctx.lineTo(p.x + Math.cos(a) * p.r, p.y + Math.sin(a) * p.r); } ctx.closePath(); ctx.fillStyle = (p.pink ? "rgba(246,183,210," : "rgba(255,255,255,") + p.o + ")"; ctx.fill(); }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 90 && d > 0) { p.vx += dx / d * .4; p.y += dy / d * 1.4; }
        p.vx *= .93; p.x += p.vx;
        if (!reduce) { p.y += p.vy; p.a += p.va; }
        if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        draw(p);
      });
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); make(); frame();
    addEventListener("resize", function () { size(); make(); if (reduce) frame(); });
    var hero = cv.parentElement;
    hero.addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
  })();

  /* ---------- boot (other modules register renderers before this runs) ---------- */
  document.addEventListener("DOMContentLoaded", function () { setLang(initialLang(), false); });
})();
