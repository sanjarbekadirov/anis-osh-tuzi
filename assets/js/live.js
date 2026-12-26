/*
 * Jonli bo'limlar: hero'dagi fon videosi, bir dona tuzning yo'li, 2013/2026 javoni,
 * ustalar videolari, taom tanlash va paketning 3D burilishi.
 * «Harakatni kamaytirish» yoqilgan bo'lsa, hammasi tinch holatda ko'rinadi.
 */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, L = A.L, el = A.el, CFG = A.cfg;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saver = !!(navigator.connection && navigator.connection.saveData);
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function seen(node, fn, opt) {
    if (!("IntersectionObserver" in window)) { fn(true); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { fn(e.isIntersecting); }); }, opt || {}).observe(node);
  }
  function clip(src, poster) {
    var v = el("video", { playsinline: "", muted: "", loop: "", preload: "none", poster: poster || null, "aria-hidden": "true", tabindex: "-1" });
    v.muted = true; v.loop = true; v.src = src;
    return v;
  }
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  /* ---------- 1. Hero: fondagi zavod videosi. Video kelguncha (yoki u o'chiq bo'lsa) rasm turadi ---------- */
  (function heroVideo() {
    var box = $(".hero-media"); if (!box || calm || saver) return;
    var v = clip(matchMedia("(max-width: 860px)").matches ? "media/zavod-tel.mp4" : "media/zavod-keng.mp4", null);
    v.addEventListener("playing", function () { v.classList.add("on"); });
    box.appendChild(v);
    seen(box, function (x) { if (x) play(v); else v.pause(); });
  })();

  /* ---------- 2. Bir dona tuzning yo'li: pastga surganda bosqichlar almashadi ---------- */
  (function journey() {
    var root = $(".journey"); if (!root) return;
    var steps = $$(".j-step", root), win = $(".j-window", root), grain = $(".j-grain", root), vids = [], cur = -1, near = false;
    if (calm || !("IntersectionObserver" in window)) return; // oddiy ro'yxat ko'rinishi qoladi
    root.classList.add("live"); root.style.setProperty("--n", steps.length);
    steps.forEach(function (s) {
      var img = $(".j-still", s), v = saver ? el("img", { src: img.getAttribute("src"), alt: "" }) : clip(s.getAttribute("data-clip"), img.getAttribute("src"));
      win.appendChild(v); vids.push(v);
    });
    function set(i) {
      if (i === cur) return; cur = i; root.setAttribute("data-step", i);
      steps.forEach(function (s, n) { s.classList.toggle("on", n === i); s.classList.toggle("past", n < i); });
      vids.forEach(function (v, n) { v.classList.toggle("on", n === i); if (!v.play) return; if (n === i && near) play(v); else v.pause(); });
      if (vids[i + 1] && vids[i + 1].play && near) vids[i + 1].preload = "auto";
    }
    var tick = false;
    function update() {
      tick = false;
      var r = root.getBoundingClientRect(), run = r.height - innerHeight, p = clamp(-r.top / Math.max(1, run), 0, 1);
      root.style.setProperty("--p", p.toFixed(4));
      grain.style.transform = "translate(-50%,-50%) rotate(" + (p * 900).toFixed(0) + "deg)";
      set(Math.min(steps.length - 1, Math.floor(p * steps.length)));
    }
    function ask() { if (!tick) { tick = true; requestAnimationFrame(update); } }
    seen(root, function (v) { near = v; if (v) { var c = cur; cur = -1; set(Math.max(0, c)); ask(); } else vids.forEach(function (x) { if (x.pause) x.pause(); }); }, { rootMargin: "300px 0px" });
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); update();
    steps.forEach(function (s, i) {
      s.addEventListener("click", function () { var run = root.offsetHeight - innerHeight; scrollTo({ top: root.offsetTop + run * ((i + .5) / steps.length), behavior: "smooth" }); });
    });
  })();

  /* ---------- 3. Javon: 2013 va 2026 ---------- */
  (function shelf() {
    var box = $("#shelf"); if (!box) return;
    var r = $("input", box), touched = false;
    function set(v) { box.style.setProperty("--x", v + "%"); box.classList.toggle("lo", v < 16); box.classList.toggle("hi", v > 84); }
    r.addEventListener("input", function () { touched = true; set(+r.value); });
    set(+r.value);
    if (calm) return;
    var done = false;
    seen(box, function (v) {
      if (!v || done || touched) return; done = true;
      var a = 92, b = 30, s = null; r.value = a; set(a);
      requestAnimationFrame(function f(ts) {
        if (touched) return; if (!s) s = ts;
        var k = clamp((ts - s - 500) / 1700, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, x = a + (b - a) * e;
        r.value = x; set(x); if (k < 1) requestAnimationFrame(f);
      });
    }, { threshold: .45 });
  })();

  /* ---------- 4. Videolar (YouTube Shorts): bosilganda oynada ochiladi ---------- */
  function openReel(yt, title, from) {
    var d = $("#reelView"); if (!d || !A.dialog) return;
    $(".dlg-title", d).textContent = title; $(".dlg-close", d).setAttribute("aria-label", t("close"));
    var b = $(".dlg-body", d); b.textContent = "";
    b.appendChild(el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + yt + "?autoplay=1&rel=0&playsinline=1&loop=1&playlist=" + yt + "&hl=" + A.lang(), title: title,
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" }));
    A.dialog.open(d, from);
  }
  (function () { var d = $("#reelView"); if (d) d.addEventListener("close", function () { $(".dlg-body", d).textContent = ""; }); })();
  var PLAY = '<svg viewBox="0 0 60 60" width="60" height="60"><path d="M30 2 56 21 47 53H13L4 21z" fill="#AE195F"/><path d="M24 20v20l17-10z" fill="#fff"/></svg>';
  A.onRender(function () {
    var box = $("#reels"); if (!box) return;
    box.textContent = "";
    (CFG.reels || []).forEach(function (r) {
      var name = L(r.name);
      var b = el("button", { type: "button", "class": "reel", "aria-label": t("v.play", { name: name }) }, [
        el("img", { src: r.img, alt: "", width: 540, height: 960, loading: "lazy", decoding: "async" }),
        el("span", { "class": "reel-play", "aria-hidden": "true", html: PLAY }),
        el("span", { "class": "reel-cap" }, [el("b", { text: name }), el("span", { text: L(r.sub) })])
      ]);
      b.addEventListener("click", function () { openReel(r.yt, name, b); });
      box.appendChild(b);
    });
  });
  $$("[data-story]").forEach(function (b) { var s = CFG.storyVideo; if (!s) { b.hidden = true; return; } b.addEventListener("click", function () { openReel(s.yt, t("b.title"), b); }); });

  /* ---------- 5. Bugun nima pishiramiz? ---------- */
  var DISHES = [
    { id: "osh", nav: "birinchi", size: "1", recipe: "osh" }, { id: "shorva", nav: "birinchi", size: "1", recipe: "noxat-shorva" },
    { id: "achichuk", nav: "oliy", size: "1" }, { id: "salat", nav: "oliy", size: "1", recipe: "sabzavot-salati" }, { id: "non", nav: "oliy", size: "1" }
  ];
  function sprinkle(node, n) {
    if (calm || !node.animate) return;
    var h = node.clientHeight, w = node.clientWidth;
    for (var i = 0; i < n; i++) (function () {
      var g = el("i", { "class": "salt" }), s = 3 + Math.random() * 6, x = w * (.3 + Math.random() * .4);
      g.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + x + "px"; node.appendChild(g);
      var a = g.animate([{ transform: "translateY(-20px) rotate(0)", opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .8 }, { transform: "translate(" + (Math.random() * 90 - 45) + "px," + (h * (.45 + Math.random() * .3)) + "px) rotate(" + (Math.random() * 720 - 360) + "deg)", opacity: 0 }],
        { duration: 800 + Math.random() * 700, delay: Math.random() * 450, easing: "cubic-bezier(.5,.1,.9,.6)", fill: "both" });
      a.onfinish = function () { g.remove(); };
    })();
  }
  (function picker() {
    var root = $(".picker"); if (!root) return;
    var list = $("#dishes"), out = $("#dishOut"), stage = $("#dishStage"), cur = "osh";
    var plate = el("div", { "class": "k-plate" }), pack = el("img", { "class": "k-pack", alt: "", width: 463, height: 640 });
    DISHES.forEach(function (d) { plate.appendChild(el("img", { src: "img/taom-" + d.id + ".webp", alt: "", "data-d": d.id, loading: "lazy", decoding: "async" })); });
    stage.appendChild(plate); stage.appendChild(pack);
    function show(first) {
      var d = DISHES.filter(function (x) { return x.id === cur; })[0], p = (CFG.products || {})[d.nav] || {};
      root.setAttribute("data-nav", d.nav);
      $$("img", plate).forEach(function (i) { i.classList.toggle("on", i.getAttribute("data-d") === cur); });
      var src = (p.images || {})[d.size]; if (pack.getAttribute("src") !== src) { pack.src = src; if (!first && !calm && pack.animate) pack.animate([{ transform: "translateY(60px) rotate(16deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.2,1.2,.3,1)" }); }
      out.textContent = "";
      out.appendChild(el("p", { "class": "k-use", text: t("k.use") }));
      out.appendChild(el("p", { "class": "k-nav", text: "Anis " + t("grade." + d.nav) }));
      out.appendChild(el("p", { "class": "k-tip", text: t("k." + cur + ".tip") }));
      out.appendChild(el("div", { "class": "ctas" }, [
        d.recipe ? el("a", { "class": "btn btn-white", href: "retseptlar.html#" + d.recipe, text: t("k.recipe") }) : null,
        el("a", { "class": "btn btn-ghost", href: d.nav + "-nav.html", text: t("k.product") })
      ]));
      if (!first) sprinkle(stage, 34);
    }
    A.onRender(function () {
      list.textContent = "";
      DISHES.forEach(function (d) {
        var b = el("button", { type: "button", "aria-pressed": String(d.id === cur), text: t("k." + d.id) });
        b.addEventListener("click", function () { cur = d.id; $$("button", list).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); show(false); });
        list.appendChild(b);
      });
      show(true);
    });
  })();

  /* ---------- 6. Paket sichqonchaga qarab buriladi (faqat paket ustida) ---------- */
  if (!calm && matchMedia("(hover:hover)").matches) $$(".prod .pic img, .pd-pic img").forEach(function (img) {
    var box = null;
    img.addEventListener("pointerenter", function () { box = { w: img.offsetWidth, h: img.offsetHeight }; });
    img.addEventListener("pointermove", function (e) {
      if (!box) return;
      var x = clamp(e.offsetX / box.w - .5, -.5, .5), y = clamp(e.offsetY / box.h - .5, -.5, .5);
      img.style.transform = "perspective(800px) rotateY(" + (x * 26).toFixed(1) + "deg) rotateX(" + (-y * 20).toFixed(1) + "deg) scale(1.05)";
    });
    img.addEventListener("pointerleave", function () { box = null; img.style.transform = ""; });
  });

  /* ---------- 7. Retsept havolasi: retseptlar.html#osh ---------- */
  function openHash() { var b = document.querySelector('.rcard[data-id="' + location.hash.slice(1) + '"]'); if (b) b.click(); }
  if ($("#rgrid")) { addEventListener("load", function () { setTimeout(openHash, 60); }); addEventListener("hashchange", openHash); }

  /* ---------- 8. Bo'limlar ohista chiqadi ---------- */
  if (!calm && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px" });
    addEventListener("DOMContentLoaded", function () {
      $$(".pgrid > *, .reels > *, .tiles > *, .howto > li, .timeline > li, .rgrid > *, .c-card, .pd-specs > *, .frame, .steps > li").forEach(function (n) {
        if (n.getBoundingClientRect().top < innerHeight) return;
        n.classList.add("rise"); n.style.setProperty("--d", ((Array.prototype.indexOf.call(n.parentNode.children, n) % 5) * 80) + "ms"); io.observe(n);
      });
    });
  }
})();
