/* Retsept kartochkalari */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, L = A.L, el = A.el, R = window.RECIPES || [];
  var grid = document.getElementById("rgrid");
  if (!grid) return;

  A.onRender(function () {
    grid.textContent = "";
    R.forEach(function (r) {
      var meta = [L(r.time), L(r.servings)].filter(Boolean).join(" · ");
      grid.appendChild(el("article", { "class": "rcard" }, [
        el("div", { "class": "im" }, [el("img", { src: r.image, alt: L(r.alt), width: r.w, height: r.h, loading: "lazy", decoding: "async" })]),
        el("div", null, [el("h3", { text: L(r.title) }), meta ? el("p", { "class": "meta", text: meta }) : null])
      ]));
    });
  });
})();
