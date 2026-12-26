/*
 * Hamkorlik formasi.
 * Ariza SITE_CONFIG.TELEGRAM_PROXY_URL (Cloudflare Worker) ga POST JSON qilib yuboriladi.
 * Bot token va chat ID frontendda YO'Q — ular faqat Worker secret'larida.
 */
(function () {
  "use strict";
  var A = window.ANIS, t = A.t, L = A.L, el = A.el, CFG = A.cfg;
  var f = document.getElementById("partnerForm");
  if (!f) return;
  var m = document.getElementById("formMsg"), btn = f.querySelector('button[type="submit"]');
  var nameI = f.querySelector("#p-name"), phoneI = f.querySelector("#p-phone"), regionS = f.querySelector("#p-region");
  var skuSel = f.querySelector("#p-sku"), comment = f.querySelector("#p-comment"), hp = f.querySelector('[name="company_website"]');
  var toast = document.getElementById("toast");
  var lastPrefill = "", busy = false;

  /* ---------- SKU select + prefill from drawer ---------- */
  A.onRender(function () {
    var v = skuSel.value || "all";
    skuSel.textContent = "";
    ["all"].concat(A.productSkus ? A.productSkus() : []).forEach(function (k) {
      skuSel.appendChild(el("option", { value: k, text: t("sku." + k) }));
    });
    skuSel.value = v;
    if (m.dataset.state === "idle") m.textContent = t("form.note");
  });
  A.prefillPartner = function (sku) {
    if (skuSel.querySelector('option[value="' + sku + '"]')) skuSel.value = sku;
    var line = t("form.prefill", { sku: t("sku." + sku) });
    if (!comment.value.trim() || comment.value === lastPrefill) comment.value = line;
    lastPrefill = line;
  };

  /* ---------- phone mask: +998 (XX) XXX-XX-XX ---------- */
  function format(d) {
    var r = "+998", n = d.slice(3);
    if (!n.length) return r;
    r += " (" + n.slice(0, 2);
    if (n.length > 2) r += ") " + n.slice(2, 5);
    if (n.length > 5) r += "-" + n.slice(5, 7);
    if (n.length > 7) r += "-" + n.slice(7, 9);
    return r;
  }
  function maskPhone() {
    var raw = phoneI.value.replace(/\D/g, "");
    // foydalanuvchi faqat "+998" ni ham o'chirsa — maydon bo'sh qoladi
    if (!raw || raw === "9" || raw === "99" || raw === "998") { phoneI.value = raw ? "+998" : ""; return; }
    var d = raw.indexOf("998") === 0 ? raw.slice(0, 12) : ("998" + raw).slice(0, 12);
    phoneI.value = format(d);
  }
  phoneI.addEventListener("focus", function () { if (!phoneI.value) phoneI.value = "+998"; });
  phoneI.addEventListener("blur", function () { if (phoneI.value === "+998") phoneI.value = ""; });
  phoneI.addEventListener("input", maskPhone);
  phoneI.setAttribute("placeholder", "+998 (__) ___-__-__");
  function phoneDigits() { return phoneI.value.replace(/\D/g, ""); }
  function phoneValid() { var d = phoneDigits(); return d.length === 12 && d.indexOf("998") === 0; }

  /* ---------- feedback ---------- */
  function msg(text, kind) { m.dataset.state = kind || "info"; m.className = "form-note msg-" + (kind || "info"); m.textContent = text; }
  function showToast(text, kind) {
    if (!toast) return;
    toast.textContent = text; toast.className = "toast show " + (kind || "");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.className = "toast " + (kind || ""); }, 5200);
  }
  function setBusy(on) {
    busy = on; btn.disabled = on; btn.classList.toggle("loading", on);
    btn.setAttribute("aria-busy", String(on));
    btn.textContent = t(on ? "form.sending" : "form.submit");
  }
  function contactFallback() {
    var c = CFG.contacts || {}, wrap = el("span", { "class": "fallback" });
    var tel = (c.phone || "").replace(/[^\d+]/g, "");
    var tg = /^https?:\/\//.test(c.telegram || "") ? c.telegram : "";
    if (tel.length >= 9) wrap.appendChild(el("a", { href: "tel:" + tel, text: c.phone }));
    if (tg) { if (wrap.firstChild) wrap.appendChild(document.createTextNode(" · ")); wrap.appendChild(el("a", { href: tg, target: "_blank", rel: "noopener", text: "Telegram" })); }
    return wrap.firstChild ? wrap : null;
  }
  // Proksi ulanmaguncha: tayyor matnni SMS qilish, qo'ng'iroq yoki nusxalash
  function offline(d) {
    var c = CFG.contacts || {}, tel = (c.phone || "").replace(/[^\d+]/g, "");
    var text = t("form.sms.text", { name: d.name, phone: d.phone, region: d.region, type: d.type_label, sku: d.sku_label }) + (d.comment ? " " + d.comment : "");
    if (!tel) { msg(t("form.offline"), "error"); return; }
    msg(t("form.ready"), "ok");
    var copy = el("button", { type: "button", "class": "btn btn-outline", text: t("form.copy") });
    copy.addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { copy.textContent = t("form.copied"); }); });
    m.appendChild(el("span", { "class": "f-acts" }, [
      el("a", { "class": "btn btn-primary sms", href: "sms:" + tel + "?&body=" + encodeURIComponent(text), text: t("form.sms") }),
      el("a", { "class": "btn btn-outline", href: "tel:" + tel, text: c.phone }), copy
    ]));
  }
  function invalid(input, on) { input.setAttribute("aria-invalid", String(on)); }
  nameI.addEventListener("input", function () { invalid(nameI, false); });
  phoneI.addEventListener("input", function () { invalid(phoneI, false); });

  /* ---------- submit ---------- */
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    if (!nameI.value.trim()) { invalid(nameI, true); msg(t("err.name"), "error"); nameI.focus(); return; }
    if (!phoneValid()) { invalid(phoneI, true); msg(t("err.phone"), "error"); phoneI.focus(); return; }

    // Honeypot: bot to'ldirgan bo'lsa, hech narsa yubormasdan "muvaffaqiyat" ko'rsatamiz
    if (hp && hp.value) { msg(t("form.ok"), "ok"); f.reset(); return; }

    var url = (CFG.TELEGRAM_PROXY_URL || "").trim();
    var type = (f.querySelector('input[name="type"]:checked') || {}).value || "";
    var regionOpt = regionS.options[regionS.selectedIndex];
    var payload = {
      name: nameI.value.trim().slice(0, 80),
      phone: format(phoneDigits()),
      region: regionOpt ? regionOpt.textContent : "",
      type: type,
      type_label: t("type." + type),
      sku: skuSel.value,
      sku_label: t("sku." + skuSel.value),
      comment: comment.value.trim().slice(0, 600),
      lang: A.lang(),
      page: location.href.split("#")[0],
      company_website: hp ? hp.value : ""
    };

    if (!/^https:\/\//.test(url)) { offline(payload); return; }

    setBusy(true);
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.ok === false) throw new Error(j.error || r.status); });
    }).then(function () {
      msg(t("form.ok"), "ok"); showToast(t("form.ok"), "ok");
      f.reset(); lastPrefill = "";
    }).catch(function () {
      msg(t("form.fail"), "error");
      var fb = contactFallback(); if (fb) { m.appendChild(document.createTextNode(" ")); m.appendChild(fb); }
      showToast(t("form.fail"), "error");
    }).then(function () { clearTimeout(timer); setBusy(false); });
  });
  m.dataset.state = "idle";

  // Boshqa sahifadan «Ulgurji narx so'rash» bilan kelinganda (hamkorlik.html?sku=birinchi-3) mahsulotni belgilaymiz
  var urlSku = (location.search.match(/[?&]sku=([a-z0-9-]+)/) || [])[1], prefilled = false;
  A.onRender(function () {
    if (prefilled || !urlSku) return;
    prefilled = true;
    A.prefillPartner(urlSku);
  });
})();
