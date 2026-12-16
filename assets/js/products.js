/* Mahsulot kartochkalari: qadoq almashtirgich + texnik xususiyatlar drawer */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, L = A.L, el = A.el, P = (A.cfg.products || {});
  var state = {}; // { oliy: "1", birinchi: "3" }
  var drawer = document.getElementById("specs");
  var drawerKey = null;

  document.querySelectorAll(".prod[data-product]").forEach(function (card) {
    var key = card.getAttribute("data-product"), p = P[key] || {};
    var sizes = p.sizes && p.sizes.length ? p.sizes : ["1"];
    var images = p.images || {};
    state[key] = sizes[0];
    var img = card.querySelector(".pic img"), desc = card.querySelector(".desc"), box = card.querySelector(".sizes");
    var badge = card.querySelector(".pic .size-badge");
    var fallback = images[sizes[0]] || img.getAttribute("src");

    img.addEventListener("error", function () {
      // 3 kg rasm topilmasa: 1 kg rasm + aniq hajm belgisi
      if (img.getAttribute("src") !== fallback) { img.src = fallback; card.classList.add("img-fallback"); }
    });

    function render() {
      var size = state[key];
      desc.textContent = t("desc." + key + "." + size) || t("desc." + key + ".1");
      var src = images[size] || fallback;
      if (img.getAttribute("src") !== src && !card.classList.contains("img-fallback")) img.src = src;
      if (src === fallback) card.classList.remove("img-fallback");
      img.alt = t("alt.pack", { grade: t("grade." + key), size: size });
      badge.textContent = size + " " + t("unit.kg");
      card.setAttribute("data-size", size);

      box.textContent = "";
      if (sizes.length > 1) {
        sizes.forEach(function (s) {
          var b = el("button", { type: "button", "class": "chip", "aria-pressed": String(s === size), text: s + " " + t("unit.kg") });
          b.addEventListener("click", function () {
            if (state[key] === s) return;
            state[key] = s;
            card.classList.remove("img-fallback");
            render();
            box.querySelector('[aria-pressed="true"]').focus();
          });
          box.appendChild(b);
        });
      } else {
        box.appendChild(el("span", { "class": "chip static", text: size + " " + t("unit.kg") }));
      }
    }
    A.onRender(render);

    var specsBtn = card.querySelector("[data-specs]");
    if (specsBtn && drawer) specsBtn.addEventListener("click", function () {
      drawerKey = key; fillDrawer(); A.dialog.open(drawer, specsBtn);
    });
  });

  /* ---------- drawer ---------- */
  function row(label, value) {
    value = (value || "").trim();
    if (!value) return null;
    return el("div", { "class": "spec-row" }, [el("dt", { text: label }), el("dd", { text: value })]);
  }
  function group(title, rows) {
    rows = rows.filter(Boolean);
    if (!rows.length) return null;
    return el("section", { "class": "spec-group" }, [el("h3", { text: title }), el("dl", null, rows)]);
  }
  function skuOf(key) { return key + "-" + state[key]; }

  // Texnik pasport guruhlari (drawer va mahsulot sahifasi uchun umumiy). Bo'sh qatorlar chiqmaydi.
  A.buildSpecs = function (key, size) {
    var p = P[key] || {}, s = p.specs || {};
    return [
      group(t("dr.product"), [
        row(t("dr.product"), t("product.name")),
        row(t("dr.grade"), t("grade." + key)),
        row(t("dr.weight"), size + " " + t("unit.kg"))
      ]),
      group(t("dr.quality"), [
        row(t("dr.nacl"), L(s.nacl)),
        row(t("dr.iodine"), L(s.iodine)),
        row(t("dr.iodineNorm"), L(s.iodineContent)),
        row(t("dr.moisture"), L(s.moisture)),
        row(t("dr.shelfLife"), L(s.shelfLife)),
        row(t("dr.packaging"), L(s.packaging))
      ]),
      group(t("dr.logistics"), [
        row(t("dr.perBlock"), L((p.perBlock || {})[size])),
        row(t("dr.barcode"), L((p.barcode || {})[size]))
      ])
    ].filter(Boolean);
  };
  // Ulgurji so'rov: forma shu sahifada bo'lsa — unga o'tamiz, bo'lmasa hamkorlik sahifasiga
  A.requestQuote = function (sku) {
    var target = document.getElementById("ariza");
    if (!target || !document.getElementById("partnerForm")) { location.href = "hamkorlik.html?sku=" + encodeURIComponent(sku) + "#ariza"; return; }
    if (A.prefillPartner) A.prefillPartner(sku);
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(function () {
      var n = document.getElementById("p-name");
      if (n) n.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      setTimeout(function () { if (Math.abs(target.getBoundingClientRect().top) > 120) target.scrollIntoView({ block: "start" }); }, 700);
    }, 60);
  };

  function fillDrawer() {
    if (!drawer || !drawerKey) return;
    var key = drawerKey, p = P[key] || {}, s = p.specs || {}, size = state[key];
    var body = drawer.querySelector(".dlg-body");
    body.textContent = "";
    drawer.querySelector(".dlg-title").textContent = t("dr.title");
    drawer.querySelector(".dlg-close").setAttribute("aria-label", t("close"));
    var img = (p.images || {})[size] || (p.images || {})[p.sizes ? p.sizes[0] : "1"];

    body.appendChild(el("div", { "class": "spec-head " + key }, [
      img ? el("img", { src: img, alt: "", width: 96, height: 132, decoding: "async" }) : null,
      el("div", null, [
        el("p", { "class": "label", text: t("product.name") }),
        el("p", { "class": "spec-name", text: t("grade." + key) + " · " + size + " " + t("unit.kg") })
      ])
    ]));
    A.buildSpecs(key, size).forEach(function (g) { body.appendChild(g); });
    body.appendChild(el("p", { "class": "form-note", text: t("dr.more") }));

    var q = drawer.querySelector("[data-quote]");
    q.textContent = t("dr.quote");
  }
  A.onRender(function () { if (drawer && drawer.open) fillDrawer(); });

  if (drawer) drawer.querySelector("[data-quote]").addEventListener("click", function () {
    var sku = skuOf(drawerKey);
    A.dialog.close(drawer, false);
    A.requestQuote(sku);
  });

  A.productSkus = function () {
    var out = [];
    Object.keys(P).forEach(function (k) { (P[k].sizes || ["1"]).forEach(function (s) { out.push(k + "-" + s); }); });
    return out;
  };
})();
