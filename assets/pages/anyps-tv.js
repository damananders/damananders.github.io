/* pages/anyps-tv.js: the television at the top of the AnyPS page shows screenshots, one after another (prefix ap-).
 * The list is /assets/data/anyps-shots.json, entries marked "tv". Clicking the picture opens it large (the gallery's viewer).
 * It rests while off screen, while the tab is hidden, after Pause, and for anyone who asked for less motion.
 * Without this file the first picture simply stays. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document, HOLD = 6000;
  Site.data("anyps-shots").then(function (d) {
    var L = ((d && d.shots) || []).filter(function (s) { return s && s.tv && s.file; }).sort(function (a, b) { return a.tv - b.tv; }), v = (d && d.v) || 1;
    if (L.length) Site.ready(function () { start(L, v); }, "anyps:tv");
  });
  function start(L, ver) {
    var host = doc.getElementById("tvshow"), set = doc.querySelector(".ap-tv"); if (!host || !set) return;
    var el = Site.el, first = host.querySelector(".ap-shot"), n = L.length, cur = 0, stopped = Site.reducedMotion, seen = true, timer = 0;
    var pics = L.map(function (s, i) { return i ? null : first; });
    function btn(name, path, fn) { var b = el("button", { type: "button", "aria-label": name, onclick: fn }); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'; return b; }
    var open = el("button", { "class": "ap-shotbtn", type: "button", onclick: function () { Site.emit("anyps:shot", L[cur].file); } });
    var text = el("p"), pause = btn("", "", function () { stopped = !stopped; Site.sfx("tap"); paint(); });
    host.appendChild(open);
    set.appendChild(el("div", { "class": "ap-cap" }, text, btn("Previous screenshot", "M14.5 5l-7 7 7 7", function () { go(cur - 1, true); }), pause, btn("Next screenshot", "M9.5 5l7 7-7 7", function () { go(cur + 1, true); })));
    function pic(i) {
      if (!pics[i]) { pics[i] = el("img", { "class": "ap-shot", alt: "", decoding: "async", src: "/assets/shots/" + L[i].file + ".webp?v=" + ver }); host.insertBefore(pics[i], open); }
      return pics[i];
    }
    function paint() {
      clearTimeout(timer); pause.setAttribute("aria-label", stopped ? "Play the slideshow" : "Pause the slideshow");
      pause.querySelector("path").setAttribute("d", stopped ? "M8 5l11 7-11 7Z" : "M8 5v14M16 5v14");
      text.textContent = L[cur].title; open.setAttribute("aria-label", "View large: " + L[cur].title);
      if (!stopped && seen && !doc.hidden && n > 1) timer = setTimeout(function () { go(cur + 1); }, HOLD);
    }
    function go(i, user) {
      i = (i + n) % n; var p = pic(i);
      if (user) Site.sfx("tap");
      function show() {
        cur = i; pics.forEach(function (q, k) { if (q) { q.classList.toggle("is-on", k === i); q.alt = k === i ? L[k].text : ""; } });
        glow(p); paint(); if (n > 1) pic((i + 1) % n);
      }
      if (p.complete && p.naturalWidth) requestAnimationFrame(show);
      else { p.onload = show; p.onerror = function () { p.onerror = null; if (!user) { cur = i; paint(); } }; }
    }
    /* the television lights the wall: the glow takes the picture's own colour */
    var c = el("canvas"), x = null; c.width = 8; c.height = 5; try { x = c.getContext("2d", { willReadFrequently: true }); } catch (e) {}
    function glow(p) {
      if (!x || doc.documentElement.hasAttribute("data-lite")) return;
      try { x.drawImage(p, 0, 0, 8, 5); var a = x.getImageData(0, 0, 8, 5).data, r = [0, 0, 0], i; for (i = 0; i < 160; i++) if (i % 4 < 3) r[i % 4] += a[i] / 40;
        var k = 210 / Math.max(60, r[0], r[1], r[2]); set.style.setProperty("--tv", "rgb(" + r.map(function (q) { return Math.round(q * k); }).join() + ")"); } catch (e) {}
    }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; paint(); }, { threshold: .15 }).observe(host);
    doc.addEventListener("visibilitychange", paint);
    Site.on("pref:motion", function () { if (Site.reducedMotion) { stopped = true; paint(); } });
    if (first.complete && first.naturalWidth) glow(first); else first.addEventListener("load", function () { glow(first); });
    if (n > 1) setTimeout(function () { pic(1); }, 1500);
    paint();
  }
})();
