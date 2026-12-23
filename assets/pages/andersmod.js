/* pages/andersmod.js: the scan table (prefix am-). The little game keeps its health inside a real block of memory (131,072 numbers).
 * The scan really reads that block and keeps the places that hold the number you typed, like the Scanner in AndersMod Studio does. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document;
  Site.ready(function () {
    var lab = doc.getElementById("am-lab"); if (!lab) return;
    var $ = function (id) { return doc.getElementById(id); }, W = 512, H = 256, N = W * H;
    var hud = $("am-hp"), hit = $("am-hit"), form = $("am-form"), box = $("am-num"), go = $("am-go"), say = $("am-say"), count = $("am-count"), lbl = $("am-lbl"), won = $("am-won"), frz = $("am-freeze"), max = $("am-max"), again = $("am-again");
    var gc = $("am-game").querySelector("canvas"), mc = $("am-map"), g = gc.getContext("2d"), m = mc.getContext("2d"); gc.width = 1280; gc.height = 460; mc.width = W * 2; mc.height = 416;
    var still = Site.reducedMotion || doc.documentElement.hasAttribute("data-lite");
    var mem, addr, cand, frozen, flash = 0, shield = 0, sweep = 1, base = doc.createElement("canvas"), stars = []; base.width = W; base.height = H;
    for (var i = 0; i < 70; i++) stars.push([Math.random() * 1280, Math.random() * 300, Math.random() * 2 + 1]);

    function noise() { return Math.random() < .55 ? Math.floor(Math.random() * 128) : Math.floor(Math.random() * 65536); }
    function face() {                                                        /* memory as a picture: one dot is one number */
      var x = base.getContext("2d"), d = x.createImageData(W, H), a = d.data;
      for (var i = 0; i < N; i++) { var v = mem[i], block = ((i >> 5) * 2654435761 >>> 28) / 15, k = (v < 128 ? .35 + v / 300 : .12) * (.35 + block * .75); a[i * 4] = 60 * k; a[i * 4 + 1] = 150 * k; a[i * 4 + 2] = 138 * k; a[i * 4 + 3] = 255; }
      x.putImageData(d, 0, 0);
    }
    function fresh() {
      mem = new Int32Array(N); for (var i = 0; i < N; i++) mem[i] = noise();
      addr = W * Math.floor(56 + Math.random() * 110) + Math.floor(60 + Math.random() * 290); mem[addr] = 100; cand = null; frozen = false; sweep = 1;
      won.hidden = true; form.hidden = false; box.value = ""; go.textContent = "Scan"; frz.setAttribute("aria-pressed", "false"); hit.disabled = false; count.textContent = N.toLocaleString(); lbl.textContent = "numbers in memory";
      tell("This little game hides its health somewhere in these dots. Type the health you see, then scan.", go); show(); face(); wake();
    }
    function show() { hud.textContent = mem[addr]; }
    function tell(t, next) { say.textContent = t; [hit, go, frz].forEach(function (b) { b.classList.toggle("am-next", b === next); }); }
    function hurt() {
      Site.sfx("tap");
      if (frozen) { shield = 1; tell("The game takes health away, and the freeze puts it straight back. That is a cheat."); wake(); return; }
      mem[addr] = Math.max(1, mem[addr] - (7 + Math.floor(Math.random() * 9))); flash = 1;
      for (var i = 0; i < N; i += 1 + Math.floor(Math.random() * 6)) if (i !== addr) mem[i] = noise();   /* the rest of the game moves on too */
      if (mem[addr] === 1) mem[addr] = 100;
      show(); face(); wake();
      if (cand && won.hidden) tell("Health is now " + mem[addr] + ". Type the new number and scan again.", go); else if (won.hidden) tell("Health is " + mem[addr] + ". Type that number, then scan.", go);
      box.value = ""; if (won.hidden && matchMedia("(pointer:fine)").matches) box.focus({ preventScroll: true });
    }
    function scan(v) {
      var out = [], n = cand ? cand.length : N; for (var k = 0; k < n; k++) { var i = cand ? cand[k] : k; if (mem[i] === v) out.push(i); }
      return out;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); var s = box.value.trim(); if (!/^\d{1,5}$/.test(s)) { tell("Type the health number you see in the game.", go); box.focus(); return; }
      var old = cand, r = scan(+s); Site.sfx("tap");
      if (!r.length) { tell("Nothing holds " + s + ". Check the health in the game and scan again.", go); count.textContent = "0"; lbl.textContent = "matches"; cand = old; return; }
      cand = r; sweep = 0; go.textContent = "Scan again"; count.textContent = r.length.toLocaleString(); lbl.textContent = r.length === 1 ? "match" : "matches"; wake();
      if (r.length === 1 && r[0] === addr) { won.hidden = false; form.hidden = true; frz.focus({ preventScroll: true }); tell("Found it. That one dot is your health. Freeze it, then take another hit.", frz); }
      else if (r.indexOf(addr) < 0) { cand = null; go.textContent = "Scan"; tell("Those places hold " + s + ", but none of them is the health. Type the health you see to start over.", go); }
      else tell(r.length.toLocaleString() + " places hold " + s + ". Take a hit to change your health, so the scan can tell them apart.", hit);
    });
    hit.addEventListener("click", hurt);
    frz.addEventListener("click", function () { frozen = !frozen; frz.setAttribute("aria-pressed", String(frozen)); frz.textContent = frozen ? "Health is frozen" : "Freeze health"; Site.sfx("tap"); tell(frozen ? "Frozen. Now take a hit." : "The freeze is off. Hits hurt again.", frozen ? hit : frz); wake(); });
    max.addEventListener("click", function () { mem[addr] = 9999; show(); shield = 1; Site.sfx("tap"); tell("You wrote 9999 straight into the game's memory."); wake(); });
    again.addEventListener("click", function () { frz.textContent = "Freeze health"; fresh(); });

    function robot(x, y, t) {
      var b = still ? 0 : Math.sin(t * 3) * 5; g.save(); g.translate(x, y + b); if (flash > 0) g.translate(-flash * 30 + Math.sin(t * 60) * flash * 8, 0);
      var c = flash > .4 ? "#fff" : null; function R(f, a, b2, w, h, r) { g.fillStyle = c || f; g.beginPath(); g.roundRect(a, b2, w, h, r); g.fill(); }
      g.fillStyle = "rgba(0,0,0,.45)"; g.beginPath(); g.ellipse(0, 104 - b, 62, 11, 0, 0, 7); g.fill();
      R("#7a4a12", -36, 58, 26, 44, 9); R("#7a4a12", 10, 58, 26, 44, 9); var gr = g.createLinearGradient(-50, -20, 50, 70); gr.addColorStop(0, "#ffd88a"); gr.addColorStop(1, "#b36d12"); R(gr, -48, -8, 96, 78, 24); R("#b8761b", -70, 2, 20, 52, 10); R("#b8761b", 50, 2, 20, 52, 10); R(gr, -42, -84, 84, 68, 24); R("#120c06", -31, -68, 62, 36, 16);
      g.fillStyle = frozen ? "#3fd9c5" : "#ffe7a8"; g.shadowColor = g.fillStyle; g.shadowBlur = 20; g.beginPath(); g.arc(-13, -50, 7, 0, 7); g.arc(13, -50, 7, 0, 7); g.fill(); g.shadowBlur = 0; R("#7a4a12", -3, -104, 6, 22, 3); g.fillStyle = "#ff6a55"; g.beginPath(); g.arc(0, -106, 8, 0, 7); g.fill(); g.restore();
      if (frozen || shield > 0) { g.strokeStyle = "rgba(63,217,197," + (.4 + shield * .6) + ")"; g.lineWidth = 5 + shield * 9; g.shadowColor = "#3fd9c5"; g.shadowBlur = 34; g.beginPath(); g.arc(x, y, 142 + shield * 14, 0, 7); g.stroke(); g.shadowBlur = 0; }
    }
    function drawGame(t) {
      var s = g.createLinearGradient(0, 0, 0, 460); s.addColorStop(0, "#1b1030"); s.addColorStop(.55, "#6a2a3e"); s.addColorStop(.8, "#e08a3c"); g.fillStyle = s; g.fillRect(0, 0, 1280, 460);
      g.fillStyle = "#fff"; stars.forEach(function (q) { g.globalAlpha = .25 + q[2] * .2; g.fillRect(q[0], q[1], q[2], q[2]); }); g.globalAlpha = 1;
      var sun = g.createRadialGradient(860, 330, 10, 860, 330, 230); sun.addColorStop(0, "#fff0b8"); sun.addColorStop(.25, "#ffc765"); sun.addColorStop(1, "rgba(255,170,70,0)"); g.fillStyle = sun; g.fillRect(600, 60, 560, 340);
      [["#4c1d38", 300, 74, .004, 0], ["#2c1026", 344, 52, .007, 2]].forEach(function (l) { g.fillStyle = l[0]; g.beginPath(); g.moveTo(0, 460); for (var x = 0; x <= 1280; x += 20) g.lineTo(x, l[1] - Math.abs(Math.sin(x * l[3] + l[4])) * l[2]); g.lineTo(1280, 460); g.fill(); });
      g.fillStyle = "#170a14"; g.fillRect(0, 384, 1280, 76); g.fillStyle = "#ffb04e"; g.globalAlpha = .5; g.fillRect(0, 384, 1280, 3); g.globalAlpha = 1;
      var tx = 1060, ty = 300, k = Math.max(flash, shield); g.fillStyle = "#0d060c"; g.beginPath(); g.roundRect(tx - 46, ty + 24, 92, 62, 12); g.fill(); g.fillStyle = "#3b1a2c"; g.beginPath(); g.arc(tx, ty + 14, 48, Math.PI, 0); g.fill(); g.fillRect(tx - 122, ty - 6, 96, 20); g.fillStyle = "#ff4b3a"; g.shadowColor = "#ff4b3a"; g.shadowBlur = 24; g.beginPath(); g.arc(tx, ty - 6, 9 + k * 5, 0, 7); g.fill(); g.shadowBlur = 0;
      if (k > .55) { var end = frozen || shield > 0 ? 560 : 440; g.strokeStyle = "#ff6a55"; g.lineWidth = 12 * k; g.shadowColor = "#ff3b2a"; g.shadowBlur = 34; g.beginPath(); g.moveTo(tx - 124, ty + 4); g.lineTo(end, ty + 4); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 4 * k; g.stroke(); g.shadowBlur = 0; }
      robot(410, 280, t);
    }
    function drawMap(t) {
      m.imageSmoothingEnabled = false; m.globalAlpha = cand ? .42 : 1; m.fillStyle = "#070605"; m.fillRect(0, 0, 1024, 416); m.drawImage(base, 0, 24, W, 208, 0, 0, 1024, 416); m.globalAlpha = 1;
      var sx = sweep * 1024;
      if (cand) { var few = cand.length < 40, z = cand.length > 300 ? 4 : few ? 9 : 6; m.fillStyle = "#ffc24e"; m.shadowColor = "#f5b544"; m.shadowBlur = cand.length > 300 ? 0 : 16; cand.forEach(function (i) { var x = (i % W) * 2, y = ((i / W | 0) - 24) * 2; if (x < sx && y >= 0 && y < 416) m.fillRect(x - z / 2 + 1, y - z / 2 + 1, z, z); }); m.shadowBlur = 0;
        if (cand.length === 1 && sweep >= 1) { var ax = (addr % W) * 2, ay = ((addr / W | 0) - 24) * 2, r = 24 + (still ? 0 : Math.sin(t * 3) * 5); m.strokeStyle = frozen ? "#3fd9c5" : "#ffd88a"; m.lineWidth = 4; m.beginPath(); m.arc(ax, ay, r, 0, 7); m.stroke(); m.globalAlpha = .35; m.lineWidth = 2; m.beginPath(); m.moveTo(ax, 0); m.lineTo(ax, ay - r); m.moveTo(ax, ay + r); m.lineTo(ax, 416); m.moveTo(0, ay); m.lineTo(ax - r, ay); m.moveTo(ax + r, ay); m.lineTo(1024, ay); m.stroke(); m.globalAlpha = 1; } }
      if (sweep < 1) { var gr = m.createLinearGradient(sx - 160, 0, sx, 0); gr.addColorStop(0, "rgba(245,181,68,0)"); gr.addColorStop(1, "rgba(255,216,138,.6)"); m.fillStyle = gr; m.fillRect(sx - 160, 0, 160, 416); }
    }
    var raf = 0, last = 0, seen = true;
    function frame(t) {
      raf = 0; if (doc.hidden || !seen) return; var dt = Math.min(.1, (t - last) / 1000);
      if (dt > .03) { last = t; flash = Math.max(0, flash - dt * 2.2); shield = Math.max(0, shield - dt * 1.6); sweep = Math.min(1, sweep + dt * 1.7); drawGame(t / 1000); drawMap(t / 1000); }
      raf = requestAnimationFrame(frame);
    }
    function wake() { if (still) { flash = shield = 0; sweep = 1; drawGame(0); drawMap(0); return; } if (!raf) { last = performance.now() - 40; raf = requestAnimationFrame(frame); } }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; wake(); }).observe(lab);
    doc.addEventListener("visibilitychange", wake);
    lab.hidden = false; fresh();
  }, "am:scan");
})();
