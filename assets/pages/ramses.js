/* pages/ramses.js: the Ramses page (prefix rx-).
 *  1. rx:core   the living core: a black glass sphere with gold thought running through it. It turns towards the pointer and
 *               wakes up when you ask something. One small shader, copied to every core on the page.
 *  2. rx:ask    the page as a conversation: pick a question, or type one, and the matching part of the page is the answer.
 *               The box only searches this page. Links and find-in-page open the right answer.
 *  3. rx:pace   the five-step freedom slider; the core gets livelier with it.
 * Without this file the whole page shows, one section after the other. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document, root = doc.documentElement, core = { energy: 0, pace: .5, kick: function (n) { core.energy = Math.max(core.energy, n); if (core.wake) core.wake(); } };

  /* ---------- 1. the living core ---------- */
  Site.ready(function () {
    var out = Array.prototype.slice.call(doc.querySelectorAll("canvas[data-rx-core]")); if (!out.length) return;
    var cv = doc.createElement("canvas"), N = 440, gl = null; cv.width = cv.height = N;
    try { gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); } catch (e) {}
    if (!gl) return;                                                      /* the drawn sphere in the CSS stays */
    var FS = "precision highp float;uniform float T,E,P;uniform vec2 M;" +
      "float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}" +
      "float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}" +
      "float web(vec3 p,float w){vec3 q=p+vec3(n(p*1.3+T*.07),n(p*1.3+7.),n(p*1.3-T*.06))*1.5;float a=abs(n(q*1.7)-.5),b=abs(n(q*3.1+4.)-.5);return w/(a+w)*.75+w*.45/(b+w*.6)*.35;}" +
      "mat3 rot(float a,float b){float c=cos(a),s=sin(a),d=cos(b),e=sin(b);return mat3(c,0,s,0,1,0,-s,0,c)*mat3(1,0,0,0,d,-e,0,e,d);}" +
      "void main(){vec2 u=(gl_FragCoord.xy/" + N + ".-.5)*2.72;float r=length(u);vec3 gold=vec3(.95,.70,.27),hot=vec3(1.,.93,.76);" +
      "float beat=.5+.5*sin(T*1.15);float glow=exp(-max(r-.98,0.)*4.6)*(.20+.10*beat+.42*E+.12*P)*smoothstep(1.36,1.02,r);" +
      "vec3 c=gold*glow;float al=glow*.85;" +
      "if(r<1.){vec3 N=vec3(u,sqrt(1.-r*r)),V=vec3(0,0,1);mat3 R=rot(T*.13+M.x*.7,M.y*.6);vec3 s=vec3(0);" +
      "for(int i=0;i<4;i++){float k=1.-float(i)*.23;float rr=r/k;if(rr<1.){vec3 q=vec3(u/k,sqrt(1.-rr*rr));float w=web(R*q*1.25+float(i)*3.7,.014+.012*E);float run=.45+.9*smoothstep(.35,.85,n(R*q*1.6+vec3(T*.35,float(i),-T*.22)));" +
      "s+=mix(gold,hot,clamp(w*w*.9,0.,1.))*pow(w,2.1)*run*(1.05-.17*float(i));}}" +
      "float heart=exp(-dot(u-M*.10,u-M*.10)*(7.-2.5*E));s*=1.0+.7*P+1.2*E;s+=mix(gold,hot,heart*.45)*heart*(.26+.16*beat+.8*E);" +
      "float fr=pow(1.-N.z,3.2);vec3 L=normalize(vec3(-.45+M.x*.3,.75+M.y*.2,.62));vec3 H=normalize(L+V);float sp=pow(max(dot(N,H),0.),120.)*1.1+pow(max(dot(N,H),0.),14.)*.10;" +
      "vec3 L2=normalize(vec3(.8,-.45,.25));float rim=fr*(.42+.9*max(dot(N,L),0.));" +
      "vec3 b=vec3(.012,.012,.016)+s*(1.-fr*.55)+vec3(.92,.95,1.)*(sp+rim*.62)+gold*fr*max(dot(N,L2),0.)*1.3;b=1.-exp(-b*1.55);float e=smoothstep(1.,.985,r);c=mix(c,b,e);al=mix(al,1.,e);}" +
      "gl_FragColor=vec4(c,clamp(al,0.,1.));}";
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; }
    var a = sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}"), b = sh(gl.FRAGMENT_SHADER, FS); if (!a || !b) return;
    var pr = gl.createProgram(); gl.attachShader(pr, a); gl.attachShader(pr, b); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
    var U = {}; ["T", "E", "P", "M"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    var ctx = out.map(function (c) { c.width = c.height = Math.min(N, Math.round((c.clientWidth || 80) * Math.min(2, window.devicePixelRatio || 1)) || 160); return c.getContext("2d"); });
    var mx = 0, my = 0, tx = 0, ty = 0, raf = 0, last = 0, T = 12, pace = core.pace, vis = out.map(function () { return true; });
    var still = Site.reducedMotion || root.hasAttribute("data-lite");
    function draw() {
      gl.uniform1f(U.T, T); gl.uniform1f(U.E, core.energy); gl.uniform1f(U.P, pace); gl.uniform2f(U.M, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3);
      out.forEach(function (c, i) { if (!vis[i]) return; ctx[i].clearRect(0, 0, c.width, c.height); ctx[i].drawImage(cv, 0, 0, c.width, c.height); });
    }
    function tick(t) {
      raf = 0; if (doc.hidden || !vis.some(Boolean)) return;
      var dt = Math.min(.1, (t - last) / 1000);
      if (dt > .024) { last = t; T += dt * (.6 + pace * .9 + core.energy * 1.6); core.energy *= Math.pow(.32, dt); if (core.energy < .004) core.energy = 0; pace += (core.pace - pace) * dt * 4; mx += (tx - mx) * dt * 4; my += (ty - my) * dt * 4; draw(); }
      raf = requestAnimationFrame(tick);
    }
    core.wake = function () { if (still) { pace = core.pace; core.energy = Math.min(core.energy, .25); draw(); return; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    root.classList.add("rx-live"); draw(); core.wake();
    if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { vis[out.indexOf(e.target)] = e.isIntersecting; }); core.wake(); }); out.forEach(function (c) { io.observe(c); }); }
    doc.addEventListener("visibilitychange", core.wake);
    if (!still) addEventListener("pointermove", function (e) { var r = out[0].getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (innerWidth * .5))); ty = Math.max(-1, Math.min(1, -(e.clientY - r.top - r.height / 2) / (innerHeight * .6))); }, { passive: true });
    out[0].addEventListener("click", function () { core.kick(1); });
  }, "rx:core");

  /* ---------- 2. ask the page ---------- */
  Site.ready(function () {
    var ask = doc.getElementById("rx-ask"), said = doc.getElementById("rx-said"), form = doc.getElementById("rx-form"), box = doc.getElementById("rx-q"), note = doc.getElementById("rx-note"); if (!ask) return;
    var tabs = Array.prototype.slice.call(ask.querySelectorAll("[data-rx-ask]")), parts = Array.prototype.slice.call(doc.querySelectorAll("[data-rx-a]")), findable = "onbeforematch" in root, cur = "do";
    function show(k, q) {
      cur = k;
      parts.forEach(function (n) { var on = n.getAttribute("data-rx-a") === k; if (on) n.removeAttribute("hidden"); else n.setAttribute("hidden", findable ? "until-found" : ""); });
      tabs.forEach(function (t) { var on = t.getAttribute("data-rx-ask") === k; t.setAttribute("aria-pressed", String(on)); if (on && !q) q = t.textContent; });
      said.textContent = q; said.hidden = false; note.textContent = "";
      doc.body.classList.remove("rx-turn"); void said.offsetWidth; doc.body.classList.add("rx-turn");
    }
    function glide(n, block) { n.scrollIntoView({ behavior: Site.reducedMotion ? "auto" : "smooth", block: block || "start" }); }
    tabs.forEach(function (t) { t.addEventListener("click", function () { show(t.getAttribute("data-rx-ask")); core.kick(1); Site.sfx("tap"); glide(ask); }); });
    parts.forEach(function (n) { n.addEventListener("beforematch", function () { show(n.getAttribute("data-rx-a")); }); });
    function follow() {
      var n = null; try { n = location.hash.length > 1 && doc.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
      var p = n && n.closest("[data-rx-a]"); if (p) { show(p.getAttribute("data-rx-a")); core.kick(.7); n.scrollIntoView(); }
    }
    show(cur); follow(); addEventListener("hashchange", follow);
    doc.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href") === location.hash) setTimeout(follow, 0); });

    /* typing: score every short piece of the page by the words it shares with the question */
    var STOP = /^(a|an|the|is|it|its|do|does|can|i|you|your|my|me|to|of|on|in|and|or|for|with|how|what|will|are|be|if|this|that|ramses|have|use|at|from|when|where|there|any|much|which|who|why)$/;
    var SAME = { price: "free", cost: "free", costs: "free", pay: "free", privacy: "chats", private: "chats", spy: "telemetry", track: "telemetry", gpu: "graphics", vram: "graphics", cellphone: "phone", mobile: "phone", iphone: "iphone", install: "install", setup: "setup", remove: "uninstall", delete: "delete", password: "passwords", key: "keys", image: "pictures", images: "pictures", picture: "pictures", draw: "pictures", game: "games", mac: "macos", safe: "safe", virus: "smartscreen", offline: "offline", internet: "online" };
    var cards = null;
    function words(s) { return (s.toLowerCase().match(/[a-z0-9]+/g) || []); }
    function index() {
      return Array.prototype.map.call(doc.querySelectorAll(".rx-feat,.rx-faq details,.rx-principle,.rx-row__text,.rx-steps li,.rx-specs>div,.rx-scale__notes>div,.rx-ledger>div"), function (n) {
        var h = n.querySelector("h3,h4,summary,dt,strong"), old = n.closest(".rx-earlier");
        return { n: n, h: words(h ? h.textContent : ""), b: words(n.textContent), k: old ? .5 : n.closest(".rx-faq") ? 1.25 : 1 };
      });
    }
    function same(a, b) { return a === b || (a.length > 3 && b.length > 3 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); }
    form.addEventListener("submit", function (e) {
      e.preventDefault(); var q = box.value.trim(); if (!q) { box.focus(); return; }
      cards = cards || index();
      var ws = words(q).filter(function (w) { return !STOP.test(w); }).map(function (w) { return SAME[w] || w; }), best = null, top = 0;
      var rare = ws.map(function (w) { return Math.log(1 + cards.length / (1 + cards.filter(function (c) { return c.b.some(function (x) { return same(x, w); }); }).length)); });
      cards.forEach(function (c) { var s = 0; ws.forEach(function (w, i) { if (c.b.some(function (x) { return same(x, w); })) s += rare[i]; if (c.h.some(function (x) { return same(x, w); })) s += rare[i] * 1.6; }); s *= c.k; if (s > top) { top = s; best = c.n; } });
      if (!best) { note.textContent = "This page has nothing on that. Try other words, or pick a question below."; core.kick(.4); return; }
      var part = best.closest("[data-rx-a]"), pan = best.closest(".rx-ex__panel"), det = best.closest("details"), scr;
      show(part.getAttribute("data-rx-a"), q);
      if (pan) { scr = doc.getElementById(pan.getAttribute("aria-labelledby")); if (scr) scr.click(); }
      if (det) det.open = true;
      core.kick(1); Site.sfx("tap"); box.blur();
      doc.querySelectorAll(".rx-hit").forEach(function (n) { n.classList.remove("rx-hit"); }); best.classList.add("rx-hit");
      setTimeout(function () { glide(best, "center"); }, 60);
    });
  }, "rx:ask");

  /* ---------- 3. the freedom slider ---------- */
  Site.ready(function () {
    var r = doc.getElementById("rx-pace"), o = doc.getElementById("rx-pace-out"); if (!r) return;
    function set(user) { var v = +r.value; core.pace = (v - 1) / 4; r.style.setProperty("--v", (v - 1) * 25 + "%"); o.textContent = "Level " + v + " of 5"; r.setAttribute("aria-valuetext", o.textContent + (v === 1 ? ", asks before everything" : v === 5 ? ", just does it, and reports back" : "")); if (user) core.kick(.15 + core.pace * .6); }
    r.addEventListener("input", function () { set(true); }); set();
  }, "rx:pace");
})();
