/* support-jar.js: the marble jar on /support/. One marble for every dollar given this month, plus the ones you are about to add.
 * Only a picture: it listens to support.js (sup:amount, sup:progress, sup:thanks) and never touches a payment. */
(function () {
  if (!window.Site || Site.page !== "support") return;
  Site.ready(function () {
    var box = document.querySelector(".sup-jar"), cv = box && box.querySelector("canvas"), g = cv && cv.getContext("2d"); if (!g) return;
    /* the jar's own units: 520 wide, 640 tall, with 160 more above it for marbles on their way in */
    var W = 520, H = 640, UP = 160, R = 19, CX = 260, FLOOR = 596, COLORS = 6;
    var beads = [], leaving = [], queue = [], given = 0, adding = 0, each = 1, raf = 0, calm = 0, seed = 7, sheet = new Image(), goalEl = box.querySelector(".sup-jar__goal");
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function half(y) {                                   /* inside half width at a height */
      if (y < 92) return 134; if (y < 172) { var t = (y - 92) / 80; return 134 + 66 * t * t * (3 - 2 * t); }
      if (y > 556) return 200 - Math.pow((y - 556) / 44, 2) * 26; return 200;
    }
    function step() {
      var i, j, k, a, b, dx, dy, d, m, move = 0;
      for (i = 0; i < beads.length; i++) { a = beads[i]; dx = (a.x - a.px) * .985; dy = (a.y - a.py) * .99; a.px = a.x; a.py = a.y; a.x += dx; a.y += dy + .34; }
      for (k = 0; k < 6; k++) {
        for (i = 0; i < beads.length; i++) for (a = beads[i], j = i + 1; j < beads.length; j++) {
          b = beads[j]; dx = b.x - a.x; if (dx > 38 || dx < -38) continue; dy = b.y - a.y; d = dx * dx + dy * dy;
          if (d < 4 * R * R && d > .001) { d = Math.sqrt(d); m = (2 * R - d) / d * .5; dx *= m; dy *= m; a.x -= dx; a.y -= dy; b.x += dx; b.y += dy; }
        }
        for (i = 0; i < beads.length; i++) { a = beads[i]; m = half(a.y) - R; if (a.x < CX - m) a.x = CX - m; if (a.x > CX + m) a.x = CX + m; if (a.y > FLOOR - R) { a.y = FLOOR - R; a.px += (a.x - a.px) * .3; } }
      }
      for (i = 0; i < beads.length; i++) { a = beads[i]; d = Math.abs(a.x - a.px) + Math.abs(a.y - a.py); if (d < .12) { a.px = a.x; a.py = a.y; } if (d > move) move = d; a.r += (a.x - a.px) / R; }
      calm = move < .5 ? calm + 1 : 0;
    }
    function draw() {
      var s = cv.width / W; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); if (!sheet.naturalWidth) return;
      function one(a) { g.setTransform(s, 0, 0, s, a.x * s, (a.y + UP) * s); g.rotate(a.r * .25); g.drawImage(sheet, a.c * 132, 0, 132, 132, -R - 1, -R - 1, R * 2 + 2, R * 2 + 2); }
      beads.forEach(one); leaving.forEach(function (a) { g.globalAlpha = Math.max(0, a.life); one(a); g.globalAlpha = 1; });
    }
    function feed() { var q = queue.shift(); if (!q) return; beads.push({ x: CX + (rnd() - .5) * 150, y: -40 - rnd() * 40, px: 0, py: 0, r: rnd() * 6, c: Math.floor(rnd() * COLORS), mine: q === 2 }); var a = beads[beads.length - 1]; a.px = a.x + (rnd() - .5) * 3; a.py = a.y - 5; }
    var n = 0;
    function loop() {
      raf = 0; if (document.hidden) return; n++;
      if (n % 2 === 0) { feed(); if (queue.length > 24) feed(); }
      step(); step();
      leaving = leaving.filter(function (a) { a.y -= 16; a.life -= .06; return a.life > 0; });
      draw(); if (queue.length || leaving.length || calm < 30) raf = requestAnimationFrame(loop);
    }
    function wake() { calm = 0; if (Site.reducedMotion) { var i = 0; leaving = []; while (queue.length) { feed(); for (i = 0; i < 6; i++) step(); } for (i = 0; i < 260 && calm < 20; i++) step(); draw(); return; } if (!raf) raf = requestAnimationFrame(loop); }
    function drop(count, kind) { count = Math.min(count, 112 - beads.length - queue.length); while (count-- > 0) queue.push(kind); }
    function amount(d) {
      d = Math.min(40, Math.round((d || 0) / each)); if (d === adding) return; adding = d;
      queue = queue.filter(function (q) { return q !== 2; });
      beads = beads.filter(function (b) { if (b.mine) { b.life = 1; leaving.push(b); } return !b.mine; });
      drop(d, 2); wake();
    }
    document.addEventListener("sup:amount", function (e) { amount(e.detail); });
    document.addEventListener("sup:progress", function (e) {
      var goal = e.detail.goal || 75; each = Math.max(1, Math.ceil(goal / 80)); given = Math.min(100, Math.round(e.detail.month / each));
      adding = -1; beads = []; leaving = []; queue = []; drop(given, 1);
      amount(currentPick());
      if (goalEl) { goalEl.textContent = "$" + goal + " goal"; goalEl.style.bottom = ((H - FLOOR + goal / each * 1383 / 400) / H * 100).toFixed(1) + "%"; goalEl.hidden = false; }
    });
    document.addEventListener("sup:thanks", function () { drop(30, 1); wake(); });
    function currentPick() { var c = parseFloat((document.getElementById("sup-custom-input") || {}).value), on = document.querySelector(".sup-amt.is-on"); return c > 0 ? c : on ? +on.getAttribute("data-amt") : 0; }
    function size() { var w = Math.round(cv.clientWidth * Math.min(2, window.devicePixelRatio || 1)); if (w && w !== cv.width) { cv.width = w; cv.height = Math.round(w * (H + UP) / W); draw(); } }
    sheet.onload = function () { size(); amount(currentPick()); wake(); }; sheet.src = "/assets/guest/marbles.webp";
    window.addEventListener("resize", size); document.addEventListener("visibilitychange", function () { if (!document.hidden) wake(); });
  }, "support jar");
})();
