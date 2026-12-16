/* Mahsulot sahifasi (oliy-nav.html, birinchi-nav.html): qadoq tanlash, foydalanish, texnik pasport */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, el = A.el;
  var root = document.querySelector("[data-pd]");
  if (!root) return;
  var key = root.getAttribute("data-pd"), p = (A.cfg.products || {})[key] || {};
  var sizes = p.sizes && p.sizes.length ? p.sizes : ["1"];
  var m = location.hash.match(/(\d+)kg/);
  var size = m && sizes.indexOf(m[1]) >= 0 ? m[1] : sizes[0];
  var img = root.querySelector(".pd-pic img"), badge = root.querySelector(".pd-pic .size-badge");

  function render() {
    img.src = (p.images || {})[size] || (p.images || {})[sizes[0]];
    img.alt = t("alt.pack", { grade: t("grade." + key), size: size });
    badge.textContent = size + " " + t("unit.kg");
    root.querySelector(".pd-desc").textContent = t("desc." + key + "." + size) || t("desc." + key + ".1");

    var box = root.querySelector(".sizes"); box.textContent = "";
    sizes.forEach(function (s) {
      if (sizes.length < 2) { box.appendChild(el("span", { "class": "chip static", text: s + " " + t("unit.kg") })); return; }
      var b = el("button", { type: "button", "class": "chip", "aria-pressed": String(s === size), text: s + " " + t("unit.kg") });
      b.addEventListener("click", function () {
        size = s; history.replaceState(null, "", "#" + s + "kg"); render();
        root.querySelector('.sizes [aria-pressed="true"]').focus();
      });
      box.appendChild(b);
    });

    var use = root.querySelector(".pd-use"); use.textContent = "";
    (t("use." + key) || []).forEach(function (u) { use.appendChild(el("li", { text: u })); });

    var specs = document.getElementById("pdSpecs"); specs.textContent = "";
    A.buildSpecs(key, size).forEach(function (g) { specs.appendChild(g); });
  }
  A.onRender(render);

  root.querySelector("[data-quote]").addEventListener("click", function () { A.requestQuote(key + "-" + size); });
})();
