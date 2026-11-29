/* Umumiy dialog (drawer va modal): ESC, fon bosilganda yopish, scroll bloklash, fokusni qaytarish. */
(function () {
  "use strict";
  var A = window.ANIS;
  var opener = null;

  function lock(on) { document.documentElement.classList.toggle("scroll-lock", on); }

  function open(dlg, from) {
    opener = from || document.activeElement;
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    lock(true);
    var first = dlg.querySelector("[data-autofocus]") || dlg.querySelector(".dlg-close");
    if (first) first.focus({ preventScroll: true });
  }
  function close(dlg, restoreFocus) {
    if (!dlg.open) return;
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
    lock(false);
    if (restoreFocus !== false && opener && opener.focus) opener.focus({ preventScroll: true });
  }

  document.querySelectorAll("dialog.dlg").forEach(function (dlg) {
    dlg.addEventListener("close", function () { lock(false); });
    dlg.addEventListener("cancel", function () { lock(false); }); // ESC
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(dlg); }); // backdrop
    dlg.querySelectorAll(".dlg-close").forEach(function (b) { b.addEventListener("click", function () { close(dlg); }); });
  });

  A.dialog = { open: open, close: close };
})();
