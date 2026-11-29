/* Hamkorlik formasi */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, el = A.el;
  var f = document.getElementById("partnerForm"), m = document.getElementById("formMsg");
  if (!f) return;
  var skuSel = f.querySelector("#p-sku"), comment = f.querySelector("#p-comment");
  var lastPrefill = "";

  A.onRender(function () {
    var v = skuSel.value || "all";
    skuSel.textContent = "";
    ["all"].concat(A.productSkus ? A.productSkus() : []).forEach(function (k) {
      skuSel.appendChild(el("option", { value: k, text: t("sku." + k) }));
    });
    skuSel.value = v;
  });

  A.prefillPartner = function (sku) {
    if (skuSel.querySelector('option[value="' + sku + '"]')) skuSel.value = sku;
    var line = t("form.prefill", { sku: t("sku." + sku) });
    if (!comment.value.trim() || comment.value === lastPrefill) comment.value = line;
    lastPrefill = line;
  };

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = f.querySelector("#p-name"), p = f.querySelector("#p-phone");
    if (!n.value.trim()) { m.className = "form-note"; m.textContent = t("err.name"); n.focus(); return; }
    if (p.value.replace(/\D/g, "").length < 12) { m.className = "form-note"; m.textContent = t("err.phone"); p.focus(); return; }
    m.className = "form-note"; m.textContent = t("form.offline");
  });
})();
