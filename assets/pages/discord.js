/* pages/discord.js: the campfire on the Discord page. Live member counts come from the same lookup the header uses
 * (Site.live.discord(), the public invite API); if it can't be reached the line about them simply stays hidden.
 * The sky, trees and fireflies are one canvas, the flames a small WebGL one. Both stop when they are off screen,
 * in a background tab, with reduced motion or in Lite. Prefix dc-. */
(function () {
  "use strict";
  if (!window.Site || window.Site.page !== "discord") return;
  var Site = window.Site, doc = document, root = doc.documentElement, fireflies = [], wanted = 12;

  Site.ready(function () {
    var line = doc.getElementById("dc-count"); if (!line) return;
    Site.live.discord().then(function (d) {
      if (!d || !(d.members > 0) || !(d.online >= 0)) return;
      doc.getElementById("dc-members").textContent = Site.fmtNum(d.members);
      doc.getElementById("dc-online").textContent = Site.fmtNum(d.online);
      line.hidden = false;
      wanted = Math.min(140, d.online);
      if (d.online > 140 || !d.online) line.querySelector("span").remove();
    }).catch(function () {});
  }, "discord counts");

  Site.ready(function () {
    var scene = doc.getElementById("dc-scene"), sky = doc.getElementById("dc-sky"), fire = doc.getElementById("dc-fire"); if (!scene || !sky) return;
    var c = sky.getContext("2d"), W = 0, H = 0, back = null, seen = true, raf = 0, t0 = performance.now(), flame = fire && flames(fire);
    if (!flame && fire) fire.style.background = "radial-gradient(50% 60% at 50% 100%,#ffd27a,#ff7a1f 40%,transparent 75%)";
    function calm() { return Site.reducedMotion || root.hasAttribute("data-lite"); }

    function rnd(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
    function size() {
      var r = scene.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height; sky.width = W * d; sky.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
      /* stars and three rows of pines never change, so they are drawn once */
      back = doc.createElement("canvas"); back.width = sky.width; back.height = sky.height;
      var b = back.getContext("2d"), q = rnd(77), i; b.scale(d, d);
      for (i = 0; i < W * H / 5200; i++) { b.globalAlpha = .25 + q() * .7; b.fillStyle = q() < .2 ? "#ffe6bd" : "#dfe6ff"; b.beginPath(); b.arc(q() * W, q() * H * .62, .5 + q() * 1.1, 0, 7); b.fill(); }
      b.globalAlpha = 1;
      [["#241f45", .69, 74], ["#17142c", .73, 110], ["#0d0b18", .78, 160]].forEach(function (row) {
        b.fillStyle = row[0]; var y = H * row[1], x = -30;
        while (x < W + 40) {
          var h = row[2] * (.6 + q() * .8), w = h * .42, mid = Math.abs(x - W / 2) / (W / 2); h *= .55 + mid * .6;
          for (i = 0; i < 4; i++) { var k = i / 4; b.beginPath(); b.moveTo(x, y - h + h * k * .8); b.lineTo(x - w * (.28 + k * .6), y - h + h * (k * .8 + .42)); b.lineTo(x + w * (.28 + k * .6), y - h + h * (k * .8 + .42)); b.fill(); }
          b.fillRect(x - 3, y - h * .2, 6, h * .2 + 4); x += w * (.45 + q() * .7);
        }
        b.fillRect(0, y - 1, W, H - y + 2);
      });
      var g = b.createRadialGradient(W / 2, H - 90, 10, W / 2, H - 90, Math.min(620, W * .6)); g.addColorStop(0, "rgba(255,140,50,.42)"); g.addColorStop(1, "rgba(255,120,40,0)"); b.fillStyle = g; b.fillRect(0, 0, W, H);
    }
    function fly(i) { var q = rnd(i * 97 + 13); return { x: q(), y: .42 + q() * .5, s: .3 + q() * .7, p: q() * 7, r: 1.2 + q() * 1.6 }; }
    function draw(t) {
      c.clearRect(0, 0, W, H); c.drawImage(back, 0, 0, W, H);
      while (fireflies.length < wanted) fireflies.push(fly(fireflies.length + 1));
      for (var i = 0; i < Math.min(wanted, fireflies.length); i++) {
        var f = fireflies[i], x = ((f.x + Math.sin(t * .13 * f.s + f.p) * .06 + Math.sin(t * .4 * f.s + f.p * 2) * .012 + 1) % 1) * W, y = (f.y + Math.cos(t * .21 * f.s + f.p) * .05) * H, a = .35 + .65 * Math.max(0, Math.sin(t * 1.3 * f.s + f.p * 3));
        var g = c.createRadialGradient(x, y, 0, x, y, f.r * 6); g.addColorStop(0, "rgba(255,244,170," + a + ")"); g.addColorStop(.25, "rgba(255,220,100," + a * .5 + ")"); g.addColorStop(1, "rgba(255,200,70,0)");
        c.fillStyle = g; c.fillRect(x - f.r * 6, y - f.r * 6, f.r * 12, f.r * 12);
      }
      /* sparks from the fire */
      for (i = 0; i < 16; i++) { var k = (t * .22 + i * .137) % 1, sx = W / 2 + Math.sin(i * 7 + k * 5) * (16 + k * 60), sy = H - 130 - k * 300; c.globalAlpha = (1 - k) * .9; c.fillStyle = "#ffb45c"; c.fillRect(sx, sy, 2.2 - k, 2.2 - k); }
      c.globalAlpha = 1;
      if (flame) flame(t);
    }
    function tick(now) { raf = 0; draw((now - t0) / 1000); wake(); }
    function wake() { if (!raf && seen && !doc.hidden && !calm()) raf = requestAnimationFrame(tick); }
    size(); draw(3.2); wake();
    if (window.ResizeObserver) new ResizeObserver(function () { size(); draw((performance.now() - t0) / 1000); }).observe(scene);
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; wake(); }).observe(scene);
    doc.addEventListener("visibilitychange", wake);
    setInterval(wake, 2000);   /* picks up again when reduced motion or Lite is switched off */
  }, "discord campfire");

  function flames(cv) {
    var gl; try { gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); } catch (e) {} if (!gl) return null;
    var fs = "precision mediump float;uniform float t;uniform vec2 s;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}" +
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}" +
      "float b(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*n(p);p=p*2.03+7.;a*=.5;}return r;}" +
      "void main(){vec2 u=gl_FragCoord.xy/s;float x=(u.x-.5)*2.;float y=u.y;x+=(b(vec2(u.x*2.6,y*2.2-t*1.5))-.5)*1.1*y;" +
      "float q=b(vec2(u.x*5.,y*3.4-t*2.3));float w=.95*(1.-y*.8)*smoothstep(-.05,.16,y);float f=1.-abs(x)/max(w,.001);f=f*1.3+q*1.7-1.02-y*.86;f=clamp(f,0.,1.);" +
      "f*=smoothstep(0.,.07,y)*smoothstep(1.,.75,y);vec3 c=vec3(1.5,.95,.42)*pow(f,1.6)+vec3(1.,.34,.05)*pow(f,.75)*.8;gl_FragColor=vec4(min(c,1.),clamp(f*1.6,0.,1.));}";
    function sh(k, src) { var o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); return o; }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}")); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(p, "s"), cv.width, cv.height); var ut = gl.getUniformLocation(p, "t");
    return function (t) { gl.uniform1f(ut, t % 900); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  }
})();
