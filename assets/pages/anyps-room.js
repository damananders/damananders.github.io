/* pages/anyps-room.js: the AnyPS page's crossbar (prefix ap-). The page below the television is five categories, like the
 * launcher itself; one shows at a time. Sections that other scripts add later are sorted as they arrive. Arrow keys work on
 * the bar, and L1 / R1 on a connected controller step through it. Links and find-in-page open the right category.
 * Without this file every section simply shows, one after the other. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document;
  Site.ready(function () {
    var bar = doc.getElementById("ap-bar"), wrap = bar && bar.parentNode; if (!bar) return;
    var tabs = Array.prototype.slice.call(bar.querySelectorAll("[data-ap-cat]")), cats = tabs.map(function (t) { return t.getAttribute("data-ap-cat"); });
    var RULES = [["systems", /in the box|features|screenshots/i], ["run", /compatib|requirements/i], ["setup", /set up in|controls/i], ["new", /updates|release|roadmap/i], ["help", /./]];
    var findable = "onbeforematch" in doc.documentElement, cur = "systems";
    function secs() { return Array.prototype.slice.call(wrap.children).filter(function (n) { return n.tagName === "SECTION"; }); }
    function catOf(n) { var l = n.getAttribute("aria-label") || ""; for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(l) || i === RULES.length - 1) return RULES[i][0]; }
    function sort() {
      var g = doc.getElementById("gallery"), after = wrap.querySelector('section[aria-label="Features"]');
      if (g && after && !g.hasAttribute("data-ap-in")) wrap.insertBefore(g, after.nextSibling);          /* the consoles come first */
      secs().forEach(function (n) {
        if (!n.hasAttribute("data-ap-in")) { n.setAttribute("data-ap-in", catOf(n)); n.addEventListener("beforematch", function () { open(n.getAttribute("data-ap-in")); }); }
        var on = n.getAttribute("data-ap-in") === cur, mine = n.hasAttribute("data-ap-off");
        if (on && mine) { n.removeAttribute("hidden"); n.removeAttribute("data-ap-off"); }
        else if (!on && !mine && !n.hidden) { n.setAttribute("hidden", findable ? "until-found" : ""); n.setAttribute("data-ap-off", ""); }   /* a section its own script keeps hidden stays its own */
      });
    }
    function open(c, user, focus) {
      cur = c; sort();
      tabs.forEach(function (t) { var on = t.getAttribute("data-ap-cat") === c; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus({ preventScroll: true }); });
      if (!user) return;
      Site.sfx("tap"); wrap.classList.remove("ap-turn"); void wrap.offsetWidth; wrap.classList.add("ap-turn");
      var y = bar.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .6) bar.scrollIntoView({ behavior: Site.reducedMotion ? "auto" : "smooth", block: "start" });
    }
    function step(d, focus) { open(cats[(cats.indexOf(cur) + d + cats.length) % cats.length], true, focus); }
    tabs.forEach(function (t) { t.addEventListener("click", function () { open(t.getAttribute("data-ap-cat"), true); }); });
    bar.addEventListener("keydown", function (e) {
      var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); step(d, true);
    });
    function follow() {
      var n = null; try { n = location.hash.length > 1 && doc.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
      var s = n && n.closest("[data-ap-in]"); if (s) { open(s.getAttribute("data-ap-in")); n.scrollIntoView(); }
    }
    bar.hidden = false; open(cur); follow(); window.addEventListener("hashchange", follow);
    if ("MutationObserver" in window) new MutationObserver(sort).observe(wrap, { childList: true });

    /* a controller: L1 and R1 */
    var was = {}, timer = 0;
    function poll() {
      var any = false;
      Array.prototype.forEach.call(navigator.getGamepads ? navigator.getGamepads() : [], function (g) {
        if (!g) return; any = true;
        [[4, -1], [5, 1]].forEach(function (b) { var k = g.index + ":" + b[0], on = !!(g.buttons[b[0]] && g.buttons[b[0]].pressed); if (on && !was[k] && !doc.hidden && !doc.querySelector("dialog[open]")) step(b[1]); was[k] = on; });
      });
      if (!any) { clearInterval(timer); timer = 0; }
    }
    window.addEventListener("gamepadconnected", function () { if (!timer) timer = setInterval(poll, 60); });
  }, "anyps:crossbar");

  /* the television lights the wall: the glow follows the picture's own brightness */
  Site.ready(function () {
    var v = doc.getElementById("preview"), set = doc.querySelector(".ap-tv"); if (!v || !set || doc.documentElement.hasAttribute("data-lite")) return;
    var c = Site.el("canvas"), x; c.width = 8; c.height = 5; try { x = c.getContext("2d", { willReadFrequently: true }); } catch (e) {} if (!x) return;
    var seen = true; if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }).observe(set);
    setInterval(function () {
      if (!seen || doc.hidden || v.paused || v.readyState < 2) return;
      try { x.drawImage(v, 0, 0, 8, 5); var d = x.getImageData(0, 0, 8, 5).data, r = 0, g = 0, b = 0, n = 40; for (var i = 0; i < 160; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; } set.style.setProperty("--tv", "rgb(" + Math.round(r / n) + "," + Math.round(g / n) + "," + Math.round(b / n) + ")"); } catch (e) {}
    }, 160);
  }, "anyps:tv light");
})();
