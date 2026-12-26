/*
 * Jonli bo'limlar: hero'dagi tuz uyumi, bir dona tuzning yo'li, 2013/2026 javoni,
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

  /* ---------- 1. Hero: tuz yog'ilib, logodagi uyumga yig'iladi ----------
     Shakllar logodan aynan olingan (275×275 maydon). Yirik kristallar zavod videosiga oyna bo'ladi. */
  var LOGO = [[[120,19],[133,9],[155,13],[160,38],[140,54],[119,38]],[[87,65],[105,53],[123,60],[127,75],[118,91],[94,89]],[[162,56],[179,54],[193,66],[187,89],[164,94],[153,71]],[[136,91],[144,87],[150,93],[146,101],[139,101],[136,98]],[[195,129],[204,103],[224,97],[239,108],[241,132],[218,145]],[[44,115],[54,101],[72,100],[87,114],[79,138],[53,141]],[[104,109],[110,103],[118,108],[118,114],[113,118],[106,116]],[[170,112],[172,108],[180,106],[184,112],[181,120],[173,119]],[[113,135],[146,119],[169,131],[173,156],[155,179],[121,170]],[[84,145],[91,139],[94,139],[100,144],[98,155],[88,155],[84,150]],[[182,147],[188,139],[198,141],[199,151],[191,156],[185,153]],[[10,191],[42,158],[86,165],[87,210],[60,229],[28,224]],[[198,168],[239,160],[260,180],[261,209],[234,231],[200,211]],[[102,188],[109,181],[120,187],[120,196],[112,201],[104,199]],[[163,191],[173,181],[185,189],[185,199],[178,205],[166,203]],[[115,218],[144,205],[171,228],[163,265],[123,265],[108,244]]];

  (function heap() {
    var cv = $("#heap"), slot = $(".heap-slot"); if (!cv || !slot || !cv.getContext) return;
    var hero = cv.parentElement, c = cv.getContext("2d");
    var W = 0, H = 0, S = 1, ox = 0, oy = 0, K = [], G = [], pile, STEP = 4, m = { x: -999, y: -999 }, t0 = 0, on = false, raf = 0;
    var poster = new Image(); poster.src = "img/hero.webp"; poster.onload = function () { if (calm) draw(1e6); };
    var vid = null;
    if (!calm && !saver) { vid = clip("media/hero.mp4", null); vid.preload = "auto"; }

    function floor(x) { // boshlang'ich qumtepa: chetlarda past, uyum ostida balandroq
      var cx = ox + 137 * S, d = (x - cx) / (190 * S);
      return 12 + 8 * Math.sin(x / 90) + 5 * Math.sin(x / 37 + 1) + 34 * Math.exp(-d * d);
    }
    function size() {
      var r = hero.getBoundingClientRect(), q = slot.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
      W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d); c.setTransform(d, 0, 0, d, 0, 0);
      S = Math.min(q.width, q.height) / 275; ox = q.left - r.left + (q.width - 275 * S) / 2; oy = q.top - r.top + (q.height - 275 * S) / 2;
      pile = new Float32Array(Math.ceil(W / STEP) + 2); for (var i = 0; i < pile.length; i++) pile[i] = floor(i * STEP) + Math.random() * 1.6;
      build(K.length > 0); if (calm) draw(1e6);
    }
    function build(settled) {
      if (!settled) t0 = performance.now();
      K = LOGO.map(function (p, i) {
        var cx = 0, cy = 0; p.forEach(function (q) { cx += q[0] / p.length; cy += q[1] / p.length; });
        var tx = ox + cx * S, ty = oy + cy * S, still = calm || settled;
        return { p: p.map(function (q) { return [(q[0] - cx) * S, (q[1] - cy) * S]; }), big: Math.max.apply(0, p.map(function (q) { return q[0]; })) - Math.min.apply(0, p.map(function (q) { return q[0]; })) > 30, tx: tx, ty: ty,
          x: still ? tx : ox + (Math.random() * 330 - 28) * S, y: still ? ty : -60 - Math.random() * 160, vx: 0, vy: 0, a: still ? 0 : Math.random() * 6 - 3, w: (275 - cy) * 4.4 + Math.random() * 180 };
      });
    }
    function grain(x, y, v) { if (G.length < 520) G.push({ x: x, y: y, vx: (Math.random() - .5) * 1.5, vy: v || Math.random(), r: 1 + Math.random() * 2.3, a: Math.random() * 6 }); }
    function penta(x, y, r, a) { c.beginPath(); for (var k = 0; k < 5; k++) c.lineTo(x + Math.cos(a + k * 1.2566) * r, y + Math.sin(a + k * 1.2566) * r); c.closePath(); c.fill(); }
    function path(k) { var ca = Math.cos(k.a), sa = Math.sin(k.a); c.beginPath(); k.p.forEach(function (q) { c.lineTo(k.x + q[0] * ca - q[1] * sa, k.y + q[0] * sa + q[1] * ca); }); c.closePath(); }

    function draw(time) {
      c.clearRect(0, 0, W, H);
      c.fillStyle = "#fff";
      for (var i = G.length - 1; i >= 0; i--) {
        var g = G[i]; g.vy += .17; g.x += g.vx; g.y += g.vy; g.a += .09;
        var n = Math.round(g.x / STEP);
        if (n < 0 || n >= pile.length) { G.splice(i, 1); continue; }
        if (g.y >= H - pile[n]) {
          for (var q = 0; q < 8; q++) { if (n > 0 && pile[n] - pile[n - 1] > 2.2) n--; else if (n < pile.length - 1 && pile[n] - pile[n + 1] > 2.2) n++; }
          pile[n] = Math.min(floor(n * STEP) + 46, pile[n] + g.r * .8); G.splice(i, 1); continue;
        }
        penta(g.x, g.y, g.r, g.a);
      }
      c.beginPath(); c.moveTo(0, H + 1); for (var j = 0; j < pile.length; j++) c.lineTo(j * STEP, H - pile[j]); c.lineTo(W, H + 1); c.closePath(); c.fill();

      var ready = vid && vid.readyState >= 2, src = ready ? vid : (poster.complete && poster.naturalWidth ? poster : null);
      var fade = clamp((time - 2300) / 1200, 0, 1);
      K.forEach(function (k) {
        path(k); c.fillStyle = "#fff"; c.fill();
        if (k.big && src && fade > 0) {
          c.save(); path(k); c.clip(); c.globalAlpha = fade; c.drawImage(src, ox - 4 * S, oy - 4 * S, 283 * S, 283 * S); c.restore();
        }
      });
    }
    function frame(now) {
      raf = 0; if (!on) return;
      var time = now - t0;
      if (Math.random() < (time < 2600 ? .8 : .1)) grain(ox + Math.random() * 275 * S, -8);
      K.forEach(function (k) {
        if (time < k.w) return;
        var dx = k.x - m.x, dy = k.y - m.y, d = Math.hypot(dx, dy), R = 78;
        k.vx += (k.tx - k.x) * .026; k.vy += (k.ty - k.y) * .026;
        if (d < R && d > 0) { var f = (1 - d / R) * 2.6; k.vx += dx / d * f; k.vy += dy / d * f; }
        k.vx *= .84; k.vy *= .84; k.x += k.vx; k.y += k.vy; k.a *= .95;
      });
      draw(time); raf = requestAnimationFrame(frame);
    }
    function start() { if (!raf && on && !calm) raf = requestAnimationFrame(frame); }

    size(); build(false);
    if ("ResizeObserver" in window) new ResizeObserver(size).observe(hero); else addEventListener("resize", size);
    A.onRender(function () { requestAnimationFrame(size); });
    if (calm) { draw(1e6); return; }
    seen(hero, function (v) { on = v; if (vid) { if (v) play(vid); else vid.pause(); } start(); });
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top;
      if (e.pointerType !== "touch") { grain(m.x, m.y); if (Math.random() < .6) grain(m.x + Math.random() * 12 - 6, m.y); }
    });
    hero.addEventListener("pointerdown", function (e) { if (e.target.closest("a,button")) return; var r = hero.getBoundingClientRect(); for (var i = 0; i < 26; i++) grain(e.clientX - r.left + Math.random() * 40 - 20, e.clientY - r.top - Math.random() * 26, .5); });
    hero.addEventListener("pointerleave", function () { m.x = m.y = -999; });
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
