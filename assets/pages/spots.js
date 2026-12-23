/* pages/spots.js: pictures with places on them (/explore/ and /uses/). A place on the picture and its card below light up together;
 * following the link scrolls to the card. Without script the places are still plain links to the cards. */
(function () {
  "use strict";
  if (!window.Site) return;
  Site.ready(function () {
    var pairs = [], held = null;
    Array.prototype.forEach.call(document.querySelectorAll("a[data-spot]"), function (a) {
      var card = document.getElementById(a.getAttribute("data-spot")); if (card) pairs.push({ a: a, card: card });
    });
    function light(p) { pairs.forEach(function (q) { var on = q === p; q.a.classList.toggle("is-on", on); q.card.classList.toggle("is-on", on); }); }
    pairs.forEach(function (p) {
      [p.a, p.card].forEach(function (n) {
        n.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") light(p); });
        n.addEventListener("pointerleave", function () { light(held); });
        n.addEventListener("focusin", function () { light(p); });
      });
      p.a.addEventListener("click", function (e) {
        e.preventDefault(); held = p; light(p); Site.sfx("open");
        p.card.scrollIntoView({ behavior: Site.reducedMotion ? "auto" : "smooth", block: "center" });
        if (!p.card.hasAttribute("tabindex")) p.card.setAttribute("tabindex", "-1");
        p.card.focus({ preventScroll: true });
      });
    });
  }, "spots");
})();
