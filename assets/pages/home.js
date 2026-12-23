/* pages/home.js: the home page's own behaviour (prefix hm-). Styles in home.css.
 *   scene   the lighthouse photo relit live in WebGL: day, dusk, night, turning beam, water, stars, lit windows.
 *           Follows the visitor's clock unless they pick a time of day (stored as "sky"). Test switches: ?sx=hour:21, ?sx=night
 *   chips   the 0 to 5 rating chips on the Wiki-Chip Dex board
 *   doors   pointer light and depth on the project doors
 *   season  moves the season layer behind the hero's words
 * The scene never starts in Lite mode or with data saver on; the plain photo shows instead. It draws one still frame under
 * reduced motion, about 30 frames a second otherwise, and stops off screen, in a hidden tab and while the page rests.
 */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document, root = doc.documentElement;
  function $(s) { return doc.querySelector(s); }
  function all(s) { return Array.prototype.slice.call(doc.querySelectorAll(s)); }
  function feature(n) { var f = Site.config && Site.config.features; return !(f && f[n] === false); }

  Site.ready(function () {
    var chips = all(".hm-chip"), lit = $(".hm-lit"), out = $("#hm-verdict"); if (!chips.length || !lit || !out) return;
    var NAMES = ["Awful", "Bad", "Weak", "Fine", "Good", "Must play"], cur = 5;
    function aim() {
      var c = chips[cur].getBoundingClientRect(), r = lit.getBoundingClientRect();
      lit.style.setProperty("--x", (c.left + c.width / 2 - r.left).toFixed(0) + "px"); lit.style.setProperty("--y", (c.top + c.height / 2 - r.top).toFixed(0) + "px");
    }
    function pick(i, quiet) {
      cur = i;
      chips.forEach(function (c, k) { c.setAttribute("aria-checked", String(k === i)); c.tabIndex = k === i ? 0 : -1; });
      out.firstChild.nodeValue = i + " out of 5: " + NAMES[i]; aim();
      if (!quiet) { Site.sfx("tap"); if (!Site.reducedMotion) { lit.classList.remove("is-go"); void lit.offsetWidth; lit.classList.add("is-go"); } }
    }
    chips.forEach(function (c, i) {
      c.addEventListener("click", function () { pick(i); });
      c.addEventListener("keydown", function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
        e.preventDefault(); pick((i + d + 6) % 6); chips[cur].focus();
      });
    });
    pick(5, true);
    if ("ResizeObserver" in window) new ResizeObserver(aim).observe(lit);
  }, "home chips");

  Site.ready(function () {
    all(".hm-door").forEach(function (d) {
      d.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = d.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, s = d.style;
        s.setProperty("--lx", (x * 100).toFixed(1) + "%"); s.setProperty("--ly", (y * 100).toFixed(1) + "%");
        if (!Site.reducedMotion && feature("tilt")) { s.setProperty("--mx", ((.5 - x) * 14).toFixed(1) + "px"); s.setProperty("--my", ((.5 - y) * 14).toFixed(1) + "px"); }
      }, { passive: true });
    });
  }, "home doors");

  Site.ready(function () {
    var i = $(".hb-search__in"); if (i && window.matchMedia("(max-width:480px)").matches) i.placeholder = "Search games";
  }, "home search hint");

  /* The season (snow, leaves, sun) belongs to the scene, not on top of the text. */
  Site.ready(function () {
    var hero = $(".hm-hero"); if (!hero || !window.MutationObserver) return;
    function take() { var n = $("body > .sn-layer"); if (n) hero.insertBefore(n, hero.children[1] || null); }
    take(); new MutationObserver(take).observe(doc.body, { childList: true });
  }, "home season");

  /* ---------- the lighthouse ---------- */
  Site.ready(function () {
    var host = $(".hm-scene"), bar = $(".hm-sky"); if (!host) return;
    var conn = navigator.connection || {};
    function none() { root.classList.add("hm-noscene"); }
    if (conn.saveData || root.hasAttribute("data-lite")) { none(); return; }
    var cv = Site.el("canvas", { "aria-hidden": "true" }), gl = null;
    try { gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" }); } catch (e) {}
    if (!gl) { none(); return; }

    function clock() {
      if (Site.debug("night")) return 1;
      var h = parseFloat(Site.debug("hour")); if (!isFinite(h)) { var d = new Date(); h = d.getHours() + d.getMinutes() / 60; }
      return h < 5.5 || h >= 20 ? 1 : h < 6.75 ? 1 - (h - 5.5) / 1.25 * .45 : h < 8.25 ? .55 - (h - 6.75) / 1.5 * .55 : h < 17 ? 0 : h < 18.75 ? (h - 17) / 1.75 * .55 : .55 + (h - 18.75) / 1.25 * .45;
    }
    var SKY = { day: 0, dusk: .55, night: 1 }, sky = Site.store.get("sky", "clock"), goal = 1, night = 1;
    if (!(sky in SKY) || !feature("dayNight")) sky = "clock";
    function setSky(v, quiet) {
      sky = v; goal = v in SKY ? SKY[v] : clock();
      all(".hm-sky button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-sky") === v)); });
      if (Site.reducedMotion || quiet) night = goal;
      kick();
    }
    if (bar) bar.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var v = b.getAttribute("data-sky"); Site.store.set("sky", v); Site.sfx("toggle"); setSky(v); });
    setInterval(function () { if (sky === "clock" && !doc.hidden) { goal = clock(); kick(); } }, 60000);

    var u = {}, ready = false, seen = true, raf = 0, last = 0, t = 0, q = 1, slow = 16, mx = 0, my = 0, px = 0, py = 0, ASPECT = 1920 / 1012;
    function awake() { return ready && seen && !doc.hidden && !root.classList.contains("hx-rest"); }
    function kick() { if (!raf && ready) raf = requestAnimationFrame(draw); }
    function draw(now) {
      raf = 0; var still = Site.reducedMotion, gap = last ? now - last : 33;
      if (!still && last && gap < 30) { raf = requestAnimationFrame(draw); return; }
      if (gap > 250) gap = 33; last = now;
      if (!still) { t += gap / 1000; slow = slow * .94 + gap * .06; if (slow > 52 && q > .5) { q -= .15; slow = 33; } }   /* slow machine: draw smaller */
      var d = Math.min(window.devicePixelRatio || 1, 1.5) * q, w = Math.max(2, Math.round(host.clientWidth * d)), h = Math.max(2, Math.round(host.clientHeight * d));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      night += (goal - night) * (still ? 1 : .08); px += (mx - px) * .09; py += (my - py) * .09;
      var a = w / h, qx = .97, qy = .97, fx, fy;
      if (a > ASPECT) qy = .97 * ASPECT / a; else qx = .97 * a / ASPECT;
      if (a < .95) { qx *= 1.5; qy *= 1.5; fx = .6; fy = .005 + qy / 2; }                                             /* phones: the tower on top, the shore under the text */
      else { fx = Math.min(1 - qx / 2 - .012, .52); fy = Math.max(qy / 2 + .012, Math.min(1 - qy / 2 - .012, .46)); }
      gl.viewport(0, 0, w, h); gl.uniform2f(u.R, w, h); gl.uniform2f(u.Q, qx, qy); gl.uniform2f(u.F, fx, fy); gl.uniform2f(u.U, px, py);
      gl.uniform1f(u.T, still ? 14 : t); gl.uniform1f(u.N, night); gl.uniform1f(u.A, still ? 2.75 : t * .42 + 2.6); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && awake()) raf = requestAnimationFrame(draw); else last = 0;
    }

    function compile(type, code) { var s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; }
    function setup() {
      var p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}")); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false;
      gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      "RQFTNAUPM".split("").forEach(function (k) { u[k] = gl.getUniformLocation(p, k); });
      tex.forEach(function (img, i) {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      });
      gl.uniform1i(u.P, 0); gl.uniform1i(u.M, 1); return true;
    }
    var tex = [];
    function load(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
    Promise.all([load("/assets/hub-bg.webp"), load("/assets/home/scene-mask.png")]).then(function (imgs) {
      tex = imgs; if (!setup()) { none(); return; }
      host.appendChild(cv); ready = true; setSky(sky, true); requestAnimationFrame(function () { cv.classList.add("is-on"); });
      cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); ready = false; cv.classList.remove("is-on"); });
      cv.addEventListener("webglcontextrestored", function () { if (setup()) { ready = true; cv.classList.add("is-on"); kick(); } });
    }, none);

    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen) kick(); }).observe(host);
    if ("MutationObserver" in window) new MutationObserver(function () { if (awake()) kick(); }).observe(root, { attributes: true, attributeFilter: ["class"] });
    doc.addEventListener("visibilitychange", function () { if (awake()) kick(); });
    window.addEventListener("resize", kick); Site.on("pref:motion", kick);
    if (feature("parallax")) window.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") { mx = .5 - e.clientX / innerWidth; my = (.5 - e.clientY / innerHeight) * .6; } }, { passive: true });
  }, "home scene");

  /* P photo, M mask (red land, green sea, blue depth), R size, Q and F the crop, T time, N 0 day / .55 dusk / 1 night, A beam angle, U pointer */
  var FS = [
    "precision highp float;uniform sampler2D P,M;uniform vec2 R,Q,F;uniform float T,N,A;uniform vec2 U;",
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}",
    "float g(vec2 p,vec2 c,float r){p-=c;p.x*=1.897;return exp(-dot(p,p)/(r*r));}",
    "float bx(vec2 p,vec2 c,vec2 e){p=abs(p-c)-e;return (1.-smoothstep(-.0004,.0009,p.x))*(1.-smoothstep(-.0008,.0016,p.y));}",
    "void main(){vec2 s=gl_FragCoord.xy/R;s.y=1.-s.y;vec2 uv=F+(s-.5)*Q;float hz=.7515;",
    "vec3 m=texture2D(M,uv).rgb;uv+=U*(m.b*.016+.003);m=texture2D(M,uv).rgb;float land=m.r,sea=m.g*(1.-land);",
    "vec2 w=uv;float per=max(uv.y-hz,0.)/.2485;if(sea>.02){float z=1./(per+.06);float a=n(vec2(uv.x*z*9.,z*7.+T*.9))-.5,b=n(vec2(uv.x*z*21.-T*.5,z*17.-T*1.3))-.5;w+=vec2(a*.010+b*.004,a*.012+b*.006)*(per+.12)*sea;}",
    "float sky=1.-max(land,smoothstep(hz-.002,hz+.002,uv.y));",
    "if(sky>.5){float d=T*.0011;w.x+=sin(T*.05+uv.y*9.)*.0012;}",
    "vec3 c=texture2D(P,w).rgb;c*=c;float L=dot(c,vec3(.3,.55,.15));",
    "vec2 lamp=vec2(.586,.157);vec2 d=uv-lamp;d.x*=1.897;float r=length(d)+1e-4;",
    "/* grading */",
    "float cl=smoothstep(.12,.75,L);float low=smoothstep(.15,hz,uv.y);",
    "vec3 dusk=mix(c*vec3(.34,.30,.50),mix(vec3(.16,.13,.36),vec3(1.05,.42,.22),pow(low,2.2))*(.22+.9*L),.62*sky+.35*sea);dusk+=land*c*vec3(.16,.05,.02);",
    "dusk+=sky*vec3(1.2,.45,.18)*g(uv,vec2(.17,hz),.30)*(.35+cl);dusk+=sea*vec3(1.1,.42,.18)*exp(-pow((uv.x-.17)*4.5,2.))*(.2+1.8*smoothstep(.02,.30,L))*.8;",
    "vec3 ngt=c*vec3(.055,.085,.17)+L*vec3(.012,.022,.05);ngt+=sky*vec3(.012,.022,.055)*(1.+low*1.6);",
    "float st=0.;vec2 q=uv*vec2(1.897,1.)*150.;vec2 id=floor(q);float hh=h(id);if(hh>.965){vec2 o=vec2(h(id+3.1),h(id+7.7))*.7+.15;st=smoothstep(.11,.0,length(fract(q)-o))*(.55+.45*sin(T*(1.+hh*2.)+hh*90.));}",
    "ngt+=sky*st*(1.-cl)*(1.-low*.8)*vec3(.8,.9,1.1);",
    "vec3 o=N<.55?mix(c,dusk,N/.55):mix(dusk,ngt,(N-.55)/.45);",
    "float lit=smoothstep(.15,.6,N);",
    "/* rotating beam: two arms, seen in perspective */",
    "float bm=0.;float ca=cos(A),sa=sin(A);float ax=d.x*sign(ca);float len=abs(ca);float wd=.012+max(ax,0.)*(.085+.10*(1.-len))/max(len,.18);float dy=d.y+ax*.035;",
    "float arm=exp(-pow(dy/wd,2.)*2.2)*smoothstep(0.,.03,ax);float arm2=exp(-pow((d.y+-ax*.035)/(.012+max(-ax,0.)*(.085+.10*(1.-len))/max(len,.18)),2.)*2.2)*smoothstep(0.,.03,-ax);",
    "float fall=1./(1.+r*2.6);bm=(arm+arm2*.8)*fall*smoothstep(.05,.45,len);",
    "vec3 warm=vec3(1.,.80,.47);float dust=.7+.5*n(uv*vec2(14.,9.)+vec2(T*.12,0.));",
    "o+=lit*warm*bm*sky*dust*(.30+1.5*cl)*.95;",
    "float face=pow(max(sa,0.),14.);",
    "o+=lit*warm*(exp(-r*r/.00022)*2.2+exp(-r/.028)*(.75+face*1.6)+exp(-r/.16)*(.10+face*.38));",
    "o+=lit*warm*face*exp(-abs(d.y)/.004)*exp(-abs(d.x)/.22)*.7;",
    "/* the beam sweeping land and sea in front */",
    "float sw=smoothstep(.0,1.,sa);float px=lamp.x+ca/max(sa,.12)*.22;float pool=exp(-pow((uv.x-px)/(.10+.12*sw),2.))*smoothstep(.0,.35,sa);",
    "o+=lit*c*warm*pool*land*smoothstep(.55,.80,uv.y)*1.15;o+=lit*warm*pool*sea*(.05+2.2*smoothstep(.02,.22,L)+.7*smoothstep(.62,.9,n(vec2(uv.x*260.,uv.y*520.-T*2.))))*.55;",
    "o+=lit*c*land*warm*exp(-pow(r/.13,2.))*1.1;",
    "/* windows */",
    "float wn=0.,wh=0.;wn+=bx(uv,vec2(0.6586,0.6082),vec2(0.0034,0.0133));wh+=g(uv,vec2(0.6586,0.6082),.026);wn+=bx(uv,vec2(0.6930,0.6033),vec2(0.0039,0.0143));wh+=g(uv,vec2(0.6930,0.6033),.026);wn+=bx(uv,vec2(0.7138,0.6072),vec2(0.0034,0.0153));wh+=g(uv,vec2(0.7138,0.6072),.026);wn+=bx(uv,vec2(0.7344,0.6112),vec2(0.0036,0.0163));wh+=g(uv,vec2(0.7344,0.6112),.026);wn+=bx(uv,vec2(0.6974,0.6606),vec2(0.0031,0.0133));wh+=g(uv,vec2(0.6974,0.6606),.026);wn+=bx(uv,vec2(0.6591,0.6660),vec2(0.0034,0.0158));wh+=g(uv,vec2(0.6591,0.6660),.026);wn+=bx(uv,vec2(0.5701,0.4516),vec2(0.0034,0.0128));wh+=g(uv,vec2(0.5701,0.4516),.026);",
    "o+=lit*vec3(1.,.56,.19)*(wn*(.35+5.*min(L,.3))*(.93+.07*sin(T*2.+uv.x*300.))+wh*.13);",
    "/* sea mist */",
    "o+=N*vec3(.05,.07,.13)*exp(-abs(uv.y-hz)*26.)*(.4+n(vec2(uv.x*7.-T*.05,uv.y*22.)));",
    "o=o*(2.51*o+.03)/(o*(2.43*o+.59)+.14);vec3 raw=c;o=mix(raw,o,smoothstep(0.,.12,N));",
    "gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(1./2.))+(h(gl_FragCoord.xy+T)-.5)/255.,1.);}"
  ].join("\n");
})();
