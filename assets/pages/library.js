/* pages/library.js — /projects/ (the Project Library): live chips on the AndersCraft and AnyPS cards and the
 * lazy AnyPS preview video on its TV, plus the workshop lamp and each object switching on. Prefix lb-.
 * The page works without this file. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document, el = Site.el, legacy = Site.legacy || {};
  function byId(id) { return doc.getElementById(id); }
  function safe(fn) { return function (v) { try { return fn(v); } catch (e) { console.error("[site] library", e); } }; }
  function chip(text, state, title) {
    return el("span", { class: "sx-chip" + (state ? " " + state : ""), title: title || null },
      state && /is-(on|off|wait)/.test(state) ? el("i", { class: "sx-dot", "aria-hidden": "true" }) : null, text);
  }

  Site.ready(function () {
    var host = byId("lb-chips-craft"); if (!host || !Site.live) return;
    host.setAttribute("aria-live", "polite");
    var status = chip("Checking", "is-wait");
    host.appendChild(status);
    Site.live.signup().then(safe(function (state) {
      var up = state === "up";
      var next = chip(up ? "Sign-ups open" : "Sign-ups offline", up ? "is-on" : "is-off");
      host.replaceChild(next, status); status = next;
    }));
    Site.live.realms().then(safe(function (s) {
      if (!s || !Array.isArray(s.realms)) return;
      var total = 0, any = false;
      s.realms.forEach(function (r) { if (r && r.online !== false && typeof r.players === "number" && r.players >= 0) { total += r.players; any = true; } });
      if (!any) return;
      host.appendChild(chip(Site.fmtNum(total) + " online", "", total === 1 ? "1 player online right now" : Site.fmtNum(total) + " players online right now"));
    }));
  }, "library chips: anderscraft");

  Site.ready(function () {
    var host = byId("lb-chips-anyps"), a = legacy.anyps; if (!host || !a || !a.version) return;
    var v = String(a.version), when = a.date ? Site.fmtDate(a.date) : "";
    var isNew = Site.store.get("anyps.seenVersion", null) !== v;
    host.appendChild(chip((isNew ? "New: V" : "V") + v, isNew ? "hb-chip--new" : "", when ? "Released " + when : null));
  }, "library chips: anyps");

  /* AnyPS preview: nothing downloads until the card is near the viewport; pauses off screen and in a hidden tab,
     and stays a poster under reduced motion or data saver. */
  Site.ready(function () {
    var v = byId("lb-vid"); if (!v || !("IntersectionObserver" in window)) return;
    var src = v.getAttribute("data-src"); if (!src) return;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && conn.saveData === true) return;
    var near = false;
    function sync() {
      var want = near && !doc.hidden && !Site.reducedMotion;
      if (!want) { if (!v.paused) v.pause(); return; }
      if (!v.getAttribute("src")) { v.muted = true; v.setAttribute("src", src); }
      if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    }
    new IntersectionObserver(function (es) { es.forEach(function (e) { near = e.isIntersecting; }); sync(); }, { rootMargin: "200px 0px" }).observe(v);
    doc.addEventListener("visibilitychange", sync);
    Site.on("pref:motion", sync);
  }, "library lazy video");

  /* The lamp: follows a mouse, or swings with the scroll where there is none. Each object in view gets the share of light
     that reaches it from the left (--l) and from the right (--r). */
  Site.ready(function () {
    var wall = doc.querySelector(".lb-wall"), items = Array.prototype.slice.call(doc.querySelectorAll(".lb-lit")); if (!wall || !items.length) return;
    if (doc.documentElement.hasAttribute("data-lite")) return;
    var inView = [], x = innerWidth * .3, y = innerHeight * .2, gx = x, gy = y, raf = 0, mouse = false;
    function clamp(v) { return Math.max(0, Math.min(1, v)); }
    function draw() {
      raf = 0; var still = Site.reducedMotion;
      if (!mouse) { gx = innerWidth * (.5 + .42 * Math.sin(scrollY / 420)); gy = innerHeight * .3; }
      x += (gx - x) * (still ? 1 : .12); y += (gy - y) * (still ? 1 : .12);
      wall.style.setProperty("--px", x.toFixed(0) + "px"); wall.style.setProperty("--py", y.toFixed(0) + "px"); wall.style.setProperty("--wy", (-scrollY % 422.5).toFixed(1) + "px");
      inView.map(function (n) { return [n, n.getBoundingClientRect()]; }).forEach(function (q) {
        var r = q[1], t = (x - r.left) / r.width, near = Math.max(0, 1 - Math.abs(y - r.top - r.height / 2) / (r.height * 1.6)), p = .55 + .45 * near;
        q[0].style.setProperty("--l", (clamp(1.05 - t) * p).toFixed(3)); q[0].style.setProperty("--r", (clamp(t - .05) * p).toFixed(3));
      });
      if (Math.abs(gx - x) + Math.abs(gy - y) > 1 && !doc.hidden) kick();
    }
    function kick() { if (!raf) raf = requestAnimationFrame(draw); }
    window.addEventListener("scroll", kick, { passive: true }); window.addEventListener("resize", kick);
    window.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse" || Site.reducedMotion) return; mouse = true; gx = e.clientX; gy = e.clientY; kick(); }, { passive: true });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var i = inView.indexOf(e.target); if (e.isIntersecting && i < 0) inView.push(e.target); if (!e.isIntersecting && i >= 0) inView.splice(i, 1); }); kick();
    }, { rootMargin: "80px 0px" });
    items.forEach(function (n) { io.observe(n); });
    if (Site.reducedMotion) return;
    var on = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; on.unobserve(e.target); var h = e.target.parentNode; h.classList.remove("is-off"); h.classList.add("is-lit"); });
    }, { threshold: .35 });
    items.forEach(function (n) { if (n.getBoundingClientRect().top > innerHeight * .8) { n.parentNode.classList.add("is-off"); on.observe(n); } });
  }, "library lamp");
})();
