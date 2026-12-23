/* pages/arcade.js: the arcade room. While nobody is playing, the cabinets take turns running their own demo picture
 * (the way real ones do), and the carpet leans a little with the pointer. The games themselves live in /assets/arcade/. */
(function () {
  "use strict";
  if (!window.Site) return;
  var S = window.Site, root = document.documentElement;
  S.ready(function () {
    var room = document.querySelector(".ac-arc-room"); if (!room) return;
    var calm = function () { return S.reducedMotion || root.hasAttribute("data-lite"); };
    var turn = -1, shown = null, busy = false, seen = true;
    function stop() { if (shown) { shown.tile.classList.remove("is-live"); if (!shown.tile.matches(":hover,:focus-within")) shown.posterOn(false); shown = null; } }
    function next() {
      var A = window.Arcade, list = A && A.games ? A.games.filter(function (g) { return !g.tile.hidden; }) : [];
      stop();
      if (!list.length || calm() || document.hidden || busy || !seen || (A.active() && A.active().isOpen())) return;
      list.sort(function (a, b) { return a.tile.offsetTop - b.tile.offsetTop || a.tile.offsetLeft - b.tile.offsetLeft; });
      turn = (turn + 1) % list.length; shown = list[turn];
      shown.tile.classList.add("is-live"); shown.posterOn(true);
    }
    room.addEventListener("pointerenter", function () { busy = true; stop(); });
    room.addEventListener("pointerleave", function () { busy = false; });
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (!seen) stop(); }).observe(room);
    setTimeout(next, 900); setInterval(next, 4200);

    var floor = room.querySelector(".ac-arc-floor"), q = 0;
    if (floor && matchMedia("(hover:hover)").matches) window.addEventListener("pointermove", function (e) {
      if (q || calm()) return;
      q = requestAnimationFrame(function () { q = 0; floor.style.setProperty("--px", ((e.clientX / innerWidth) * 2 - 1).toFixed(3)); });
    }, { passive: true });
  }, "arcade room");
})();
