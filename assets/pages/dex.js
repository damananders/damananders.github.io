/* pages/dex.js: the circuit board behind the Dex. Live traces on the front page, Chippers whose eyes follow the pointer,
 * a Chipper at the head of every inner page, and a plain message when the page's own code never arrives. */
(function () {
  "use strict";
  var d = document, root = d.documentElement, G = /^\/games\/([a-z]*)/.exec(location.pathname), page = G ? G[1] : "";
  var still = function () { return (window.Site && Site.reducedMotion) || root.dataset.motion === "reduce" || root.hasAttribute("data-lite") || matchMedia("(prefers-reduced-motion:reduce)").matches; };

  /* ---- the page code didn't load (no connection to the library, or a blocker) ---- */
  setTimeout(function () {
    if (window.DEX) return;
    d.querySelectorAll("main .gm-empty, .gm-auth__line").forEach(function (n) { if (/loading/i.test(n.textContent)) n.remove(); });
    var main = d.querySelector("main"), s = d.createElement("section"); if (!main) return;
    s.className = "dx-down"; s.setAttribute("role", "status");
    s.innerHTML = "<div><b>This page couldn't finish loading.</b><p>Check your connection. A strict ad blocker can also stop it.</p></div>";
    var b = d.createElement("button"); b.type = "button"; b.className = "btn gm-btn"; b.textContent = "Try again"; b.onclick = function () { location.reload(); };
    s.append(b); main.prepend(s);
  }, 9000);

  /* ---- a Chipper (two for the match-ups) at the head of each inner page ---- */
  var WHO = { platform: [3], compare: [1, 5], lists: [4], feed: [5], forum: [4], buddies: [5], steam: [3], fixes: [2], profile: [4], game: [3] }[page];
  function greet() {
    if (!WHO || !window.DEX) return;
    d.querySelectorAll("header.hero:not([data-dx])").forEach(function (h) {
      h.dataset.dx = "1"; var m = d.createElement("div"); m.className = "dx-mascot"; m.setAttribute("aria-hidden", "true");
      WHO.forEach(function (n) { m.append(DEX.chipper(n)); }); h.append(m);
    });
  }
  var main = d.querySelector("main");
  if (WHO && main) { new MutationObserver(greet).observe(main, { childList: true, subtree: true }); var t = setInterval(function () { greet(); if (window.DEX) clearInterval(t); }, 120); setTimeout(function () { clearInterval(t); }, 9000); }

  /* ---- eyes follow the pointer ---- */
  var px = 0, py = 0, due = false;
  function look() {
    due = false;
    d.querySelectorAll(".dx-chip").forEach(function (c) {
      var r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
      var x = px - r.left - r.width / 2, y = py - r.top - r.height / 2, k = Math.min(1, Math.hypot(x, y) / 260) * 1.7 / (Math.hypot(x, y) || 1);
      var f = c.querySelector(".cf"); if (f) f.setAttribute("transform", "translate(" + (x * k).toFixed(2) + " " + (y * k).toFixed(2) + ")");
    });
  }
  addEventListener("pointermove", function (e) { if (e.pointerType === "touch" || still()) return; px = e.clientX; py = e.clientY; if (!due) { due = true; requestAnimationFrame(look); } }, { passive: true });

  /* ---- the front page's board: three gold traces run from every Chipper into the search slot, with light on them ---- */
  var cv = d.getElementById("dx-fx"), board = d.getElementById("dx-board"), crew = d.getElementById("dx-crew"); if (!cv || !board) return;
  var g = cv.getContext("2d"), lines = [], sparks = [], hot = -1, on = true, W = 0, H = 0, dpr = 1, raf = 0, last = 0;
  var COL = ["#ff5d5d", "#ff8a4c", "#ffb547", "#f0d95c", "#9be36f", "#3ee08a"];
  function build() {
    var b = board.getBoundingClientRect(), chips = [].slice.call(crew.querySelectorAll(".dx-chip")), box = d.getElementById("gm-qbox"); if (!box || !chips.length) return;
    dpr = Math.min(2, window.devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr;
    var q = box.getBoundingClientRect(), top = q.top - b.top + 2, n = chips.length * 3; lines = [];
    var lastTop = chips[chips.length - 1].getBoundingClientRect().top, inset = Math.min(90, q.width * .12);
    chips.forEach(function (c, i) {
      var r = c.getBoundingClientRect(); if (r.top < lastTop - 4) return;            /* on phones only the lower row is wired */
      for (var k = 0; k < 3; k++) {
        var x = r.left - b.left + r.width * (.37 + k * .13), y = r.bottom - b.top - r.height * .06, ex = q.left - b.left + inset + (q.width - inset * 2) * ((i * 3 + k + .5) / n), dx = ex - x;
        var name = c.parentNode.querySelector("small"), low = name ? name.getBoundingClientRect().bottom - b.top + 4 : y; y = Math.max(y, low);
        var room = top - y, bend = Math.min(Math.abs(dx), room * .55), mid = y + (room - bend) * (dx > 0 ? .62 - k * .17 : .28 + k * .17);
        var p = [[x, y], [x, mid], [x + (dx < 0 ? -1 : 1) * Math.abs(dx), mid + bend], [ex, top]], L = 0, s = [0];
        for (var j = 1; j < 4; j++) { L += Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]); s.push(L); }
        lines.push({ p: p, s: s, L: L, c: i });
      }
    });
    draw(0);
  }
  function at(l, u) { u = Math.max(0, Math.min(l.L, u)); for (var j = 1; j < 3 && l.s[j] < u; j++); var a = l.p[j - 1], b = l.p[j], k = (u - l.s[j - 1]) / ((l.s[j] - l.s[j - 1]) || 1); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
  function path(l) { g.beginPath(); l.p.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); }
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = "round"; g.lineCap = "round";
    var lit = hot >= 0 ? hot : [].slice.call(crew.children).findIndex(function (b) { return b.getAttribute("aria-pressed") === "true"; });
    lines.forEach(function (l) {
      g.shadowBlur = 0; path(l); g.lineWidth = 4.5; g.strokeStyle = "rgba(0,0,0,.45)"; g.save(); g.translate(1, 2); g.stroke(); g.restore();
      path(l); g.lineWidth = 2.6; g.strokeStyle = l.c === lit ? COL[l.c] : "#8a6a2c"; if (l.c === lit) { g.shadowColor = COL[l.c]; g.shadowBlur = 12; } g.stroke(); g.shadowBlur = 0;
      path(l); g.lineWidth = .8; g.strokeStyle = l.c === lit ? "rgba(255,255,255,.75)" : "rgba(255,226,150,.6)"; g.stroke();
      var q = l.p[0]; g.beginPath(); g.arc(q[0], q[1], 4, 0, 7); g.fillStyle = "#c99a45"; g.fill(); g.beginPath(); g.arc(q[0], q[1], 1.8, 0, 7); g.fillStyle = "#050807"; g.fill();
    });
    sparks.forEach(function (s) {
      for (var i = 0; i < 9; i++) { var q = at(s.l, s.u - i * 5); g.globalAlpha = (1 - i / 9) * .9; g.fillStyle = i ? COL[s.l.c] : "#fff"; g.shadowColor = COL[s.l.c]; g.shadowBlur = i ? 0 : 14; g.beginPath(); g.arc(q[0], q[1], i ? 2.2 - i * .16 : 2.8, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.shadowBlur = 0;
    });
  }
  function tick(now) {
    raf = 0; if (!on || d.hidden || still()) { sparks = []; draw(); return; }
    var dt = Math.min(50, now - last); last = now;
    if (lines.length && Math.random() < dt * (hot >= 0 ? .012 : .0022)) { var pool = hot >= 0 ? lines.filter(function (l) { return l.c === hot; }) : lines; if (pool.length) sparks.push({ l: pool[Math.random() * pool.length | 0], u: 0 }); }
    sparks.forEach(function (s) { s.u += dt * .17; }); sparks = sparks.filter(function (s) { return s.u < s.l.L + 45; }); draw(); go();
  }
  function go() { if (!raf && on && !d.hidden && !still()) raf = requestAnimationFrame(tick); }
  function wake() { last = performance.now(); if (still()) draw(); go(); }
  crew.addEventListener("pointerover", function (e) { var b = e.target.closest("button"); hot = b ? [].indexOf.call(crew.children, b) : -1; wake(); });
  crew.addEventListener("pointerleave", function () { hot = -1; wake(); });
  crew.addEventListener("focusin", function (e) { hot = [].indexOf.call(crew.children, e.target.closest("button")); wake(); });
  crew.addEventListener("focusout", function () { hot = -1; wake(); });
  crew.addEventListener("click", function () { setTimeout(wake, 0); });
  new MutationObserver(function () { build(); wake(); }).observe(crew, { childList: true });
  new ResizeObserver(build).observe(board);
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on) wake(); }).observe(board);
  d.addEventListener("visibilitychange", wake);
  if (d.fonts) d.fonts.ready.then(build);
  build(); wake();
})();
