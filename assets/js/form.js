/* Hamkorlik formasi */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t;
  var f = document.getElementById("partnerForm"), m = document.getElementById("formMsg");
  if (!f) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = f.querySelector("#p-name"), p = f.querySelector("#p-phone");
    if (!n.value.trim()) { m.className = "form-note"; m.textContent = t("err.name"); n.focus(); return; }
    if (p.value.replace(/\D/g, "").length < 12) { m.className = "form-note"; m.textContent = t("err.phone"); p.focus(); return; }
    m.className = "form-note"; m.textContent = t("form.offline");
  });
})();
