/* pages/restorations.js: the machine room (prefix rs-). Each machine powers up when you reach it, its picture tube plays a small drawn scene,
 * and the wall switch turns the whole room off and on. Without this file every machine simply shows switched on. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document;
  Site.ready(function () {
    var cards = Array.prototype.slice.call(doc.querySelectorAll(".rs-card[data-m]")), lever = doc.getElementById("rs-lever"), still = Site.reducedMotion || doc.documentElement.hasAttribute("data-lite");
    if (!cards.length || !lever) return;
    var W = 264, H = 184, main = true, raf = 0, last = 0;
    function seeded(n) { return function () { n = (n * 16807) % 2147483647; return n / 2147483647; }; }
    function sky(seed, lo, hi) { var r = seeded(seed), a = [], x = -20; while (x < W + 60) { var w = 12 + r() * 26; a.push([x, lo + r() * (hi - lo), w, r()]); x += w + r() * 4; } return a; }
    var far = sky(11, 50, 96), near = sky(29, 26, 66), rnd = seeded(77), rain = []; for (var i = 0; i < 60; i++) rain.push([rnd() * W, rnd() * H, .7 + rnd()]);
    function city(x, a, col, win, base) {
      a.forEach(function (b, k) { x.fillStyle = col; x.fillRect(b[0], base - b[1], b[2], b[1] + 60); if (!win) return; x.fillStyle = win; for (var i = 4; i < b[2] - 4; i += 6) for (var j = 6; j < b[1]; j += 8) if ((i * 7 + j * 13 + k * 5) % 11 < 3) x.fillRect(b[0] + i, base - b[1] + j, 2.4, 3.4); });
    }
    function word(x, s, c) { x.font = "700 15px 'Space Grotesk',sans-serif"; x.textAlign = "center"; var w = x.measureText(s).width + 20; x.fillStyle = "rgba(4,3,8,.82)"; x.fillRect(W / 2 - w / 2, H - 32, w, 22); x.fillStyle = c; x.fillText(s, W / 2, H - 16); }
    var SCENE = {
      mho: function (x, t) {
        var g = x.createRadialGradient(W / 2, 96, 6, W / 2, 96, 170); g.addColorStop(0, "#fff0c4"); g.addColorStop(.16, "#ff8a3d"); g.addColorStop(.5, "#d81f3e"); g.addColorStop(1, "#2a0a3a"); x.fillStyle = g; x.fillRect(0, 0, W, H);
        x.save(); x.translate(W / 2, 96); x.rotate(t * .12); for (var i = 0; i < 14; i++) { x.rotate(Math.PI / 7); x.fillStyle = i % 2 ? "rgba(63,169,255,.34)" : "rgba(255,226,120,.24)"; x.beginPath(); x.moveTo(0, 0); x.lineTo(250, -24); x.lineTo(250, 24); x.fill(); } x.restore();
        x.fillStyle = "rgba(20,4,20,.3)"; for (var a = 0; a < W; a += 8) for (var b = 0; b < 70; b += 8) { var q = (1 - b / 70) * 2.7; x.beginPath(); x.arc(a + (b / 8 % 2) * 4, b, q, 0, 7); x.fill(); }
        city(x, near, "#1c0820", "#ffcf6a", H + 6);
        for (i = 0; i < 3; i++) { var p = (t * .42 + i / 3) % 1, px = -30 + p * (W + 60), py = 108 - Math.sin(p * 3.1) * (56 + i * 16); x.strokeStyle = ["#7fd0ff", "#ffe07a", "#ff8f9a"][i]; x.lineWidth = 3; x.globalAlpha = .75; x.beginPath(); x.moveTo(px - 34, py + 10 - p * 20); x.quadraticCurveTo(px - 14, py + 2, px, py); x.stroke(); x.globalAlpha = 1; x.fillStyle = "#fff"; x.beginPath(); x.arc(px, py, 3.6, 0, 7); x.fill(); }
        word(x, "READY", "#ffe9a8");
      },
      gci: function (x, t) {
        var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0a0b20"); g.addColorStop(.6, "#33246e"); g.addColorStop(1, "#5a7a2a"); x.fillStyle = g; x.fillRect(0, 0, W, H);
        x.fillStyle = "#e8f0ff"; x.beginPath(); x.arc(206, 38, 15, 0, 7); x.fill();
        [[56, Math.sin(t * .5) * .5 - .1], [178, Math.sin(t * .37 + 2) * .5]].forEach(function (l) { x.save(); x.translate(l[0], 140); x.rotate(l[1]); var b = x.createLinearGradient(0, 0, 0, -170); b.addColorStop(0, "rgba(200,255,120,.62)"); b.addColorStop(1, "rgba(200,255,120,0)"); x.fillStyle = b; x.beginPath(); x.moveTo(-4, 0); x.lineTo(-24, -170); x.lineTo(24, -170); x.lineTo(4, 0); x.fill(); x.restore(); });
        city(x, far, "#161232", "", 158); city(x, near, "#07070f", "#c8ff6a", H + 14);
        var s = Math.sin(t * 1.1) * .9, ax = 132, ay = 14, L = 74, fx = ax + Math.sin(s) * L, fy = ay + Math.cos(s) * L; x.strokeStyle = "#dfe6ff"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(ax, ay); x.lineTo(fx, fy); x.stroke(); x.save(); x.translate(fx, fy); x.rotate(-s); x.fillStyle = "#050509"; x.beginPath(); x.arc(0, 5, 4.4, 0, 7); x.fill(); x.fillRect(-3.4, 8, 6.8, 13); x.beginPath(); x.moveTo(-3, 9); x.lineTo(-13 - Math.cos(t * 5) * 2, 25); x.lineTo(3, 20); x.fill(); x.fillRect(-4, 20, 3, 8); x.fillRect(1, 20, 3, 7); x.restore();
        x.strokeStyle = "rgba(200,220,255,.34)"; x.lineWidth = 1; x.beginPath(); rain.forEach(function (r) { var y = (r[1] + t * 170 * r[2]) % H; x.moveTo(r[0], y); x.lineTo(r[0] - 2, y + 9); }); x.stroke();
        word(x, "WORK IN PROGRESS", "#c8ff6a");
      },
      soon: function (x) {
        var d = x.createImageData(W, H), a = d.data; for (var i = 0; i < a.length; i += 8) { var v = Math.random() * 190; a[i] = a[i + 4] = v; a[i + 1] = a[i + 5] = v * .72; a[i + 2] = a[i + 6] = v * .95; a[i + 3] = a[i + 7] = 255; } x.putImageData(d, 0, 0); word(x, "SEARCHING", "#ffd0f6");
      }
    };
    var M = cards.map(function (c) { var cv = c.querySelector("canvas"); cv.width = W; cv.height = H; return { el: c, x: cv.getContext("2d"), draw: SCENE[c.getAttribute("data-m")], on: false, seen: false, timer: 0 }; });
    function paint(t) { M.forEach(function (m) { if (m.on && m.seen) m.draw(m.x, t); }); }
    function loop(t) { raf = 0; if (still || doc.hidden || !M.some(function (m) { return m.on && m.seen; })) return; if (t - last > 42) { last = t; paint(t / 1000 + 3); } raf = requestAnimationFrame(loop); }
    function go() { if (!raf && !still) raf = requestAnimationFrame(loop); }
    function count() { doc.body.style.setProperty("--on", M.filter(function (m) { return m.on; }).length); }
    function power(m, on, wait) {
      clearTimeout(m.timer); m.timer = setTimeout(function () {
        if (m.on === on) return; m.on = on; m.el.classList.toggle("rs-off", !on); m.el.classList.toggle("rs-boot", on); count(); if (on) { m.draw(m.x, 4); go(); }
      }, still ? 0 : wait || 0);
    }
    M.forEach(function (m) { m.el.classList.add("rs-off"); }); count();
    lever.hidden = false;
    lever.addEventListener("click", function () {
      main = !main; lever.setAttribute("aria-checked", String(main)); lever.lastElementChild.textContent = main ? "Everything is on" : "Everything is off"; Site.sfx("tap");
      M.forEach(function (m, i) { power(m, main, main ? 160 + i * 320 : 0); });
    });
    if (!("IntersectionObserver" in window)) { M.forEach(function (m) { m.seen = true; power(m, true); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var k = cards.indexOf(e.target.closest(".rs-card")), m = M[k]; m.seen = e.isIntersecting; if (m.seen && main && !m.on && e.intersectionRatio > .3) power(m, true, 250 + (innerWidth > 760 ? k * 420 : 0)); }); go();
    }, { threshold: [0, .35] });
    M.forEach(function (m) { io.observe(m.el.querySelector(".rs-mac")); });
    doc.addEventListener("visibilitychange", go);
  }, "restorations:machines");
})();
