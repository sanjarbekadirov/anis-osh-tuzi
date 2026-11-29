/* Mahsulot kartochkalari */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, el = A.el, P = (A.cfg.products || {});

  document.querySelectorAll(".prod[data-product]").forEach(function (card) {
    var key = card.getAttribute("data-product"), p = P[key] || {};
    var sizes = p.sizes && p.sizes.length ? p.sizes : ["1"];
    var size = sizes[0];
    var img = card.querySelector(".pic img"), desc = card.querySelector(".desc"), box = card.querySelector(".sizes");

    function render() {
      var d = t("desc." + key + "." + size) || t("desc." + key + ".1");
      desc.textContent = d;
      img.alt = t("alt.pack", { grade: t("grade." + key), size: size });
      box.textContent = "";
      sizes.forEach(function (s) {
        box.appendChild(el("span", { "class": "chip", text: s + " " + t("unit.kg") }));
      });
    }
    A.onRender(render);
  });
})();
