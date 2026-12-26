/* Retsept kartochkalari va modal */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, L = A.L, el = A.el, R = window.RECIPES || [];
  var grid = document.getElementById("rgrid"), dlg = document.getElementById("recipe");
  if (!grid) return;
  var current = null;

  A.onRender(function () {
    grid.textContent = "";
    R.forEach(function (r) {
      var meta = [L(r.time), L(r.servings)].filter(Boolean).join(" · ");
      var b = el("button", { type: "button", "class": "rcard", "data-id": r.id, "aria-haspopup": "dialog", "aria-controls": "recipe" }, [
        el("span", { "class": "im" }, [el("img", { src: r.image, alt: L(r.alt), width: r.w, height: r.h, loading: "lazy", decoding: "async" })]),
        el("span", { "class": "rtxt" }, [
          el("span", { "class": "rtitle", text: L(r.title) }),
          meta ? el("span", { "class": "meta", text: meta }) : null,
          el("span", { "class": "more", text: t("recipes.open") + " →" })
        ])
      ]);
      b.addEventListener("click", function () { current = r; fill(); A.dialog.open(dlg, b); });
      grid.appendChild(b);
    });
    if (dlg && dlg.open) fill();
  });

  function fill() {
    var r = current; if (!r || !dlg) return;
    dlg.querySelector(".dlg-title").textContent = L(r.title);
    dlg.querySelector(".dlg-close").setAttribute("aria-label", t("close"));
    var body = dlg.querySelector(".dlg-body");
    body.textContent = "";
    body.appendChild(el("div", { "class": "r-hero" }, [el("img", { src: r.image, alt: L(r.alt), width: r.w, height: r.h, decoding: "async" })]));

    var facts = el("dl", { "class": "r-facts" });
    var time = L(r.time) + (L(r.timeNote) ? " (" + L(r.timeNote) + ")" : "");
    [[t("rm.time"), time], [t("rm.servings"), L(r.servings)]].forEach(function (f) {
      if (f[1]) facts.appendChild(el("div", null, [el("dt", { text: f[0] }), el("dd", { text: f[1] })]));
    });
    body.appendChild(facts);

    var cols = el("div", { "class": "r-cols" });
    var ing = el("ul", { "class": "r-ing" });
    ((r.ingredients || {})[A.lang()] || (r.ingredients || {}).uz || []).forEach(function (x) { ing.appendChild(el("li", { text: x })); });
    var steps = el("ol", { "class": "r-steps" });
    ((r.steps || {})[A.lang()] || (r.steps || {}).uz || []).forEach(function (x) { steps.appendChild(el("li", { text: x })); });
    cols.appendChild(el("section", null, [el("h3", { text: t("rm.ingredients") }), ing]));
    cols.appendChild(el("section", null, [el("h3", { text: t("rm.steps") }), steps]));
    body.appendChild(cols);

    if (r.product) {
      body.appendChild(el("div", { "class": "r-rec " + r.product }, [
        el("span", { "class": "label", text: t("rm.recommended") }),
        el("b", { text: "Anis " + t("grade." + r.product) })
      ]));
    }
  }
})();
