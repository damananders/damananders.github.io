/* pages/webstudio.js: the browser in the hero is a small working copy of the idea (prefix ws-): click words and type, change a picture,
 * add a page, pick colours, undo, look at the code, and put it "online" (pretend: nothing leaves the page). Text is only ever set as text. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, doc = document;
  Site.ready(function () {
    var br = doc.getElementById("ws-try"); if (!br) return;
    var q = function (s) { return br.querySelector(s); }, page = q(".ws-browser__page"), h = q(".ws-demo-h"), p = q(".ws-demo-p"), pics = br.querySelectorAll(".ws-demo-row button"), contact = q("[data-ws-contact]"), code = q(".ws-code"), body = q(".ws-body"), pro = q(".ws-pro"), undo = q('[data-ws="undo"]'), pals = q(".ws-pals"), go = q(".ws-go"), hint = doc.getElementById("ws-hint");
    var ART = ["craft", "anyps", "rest", "ramses", "mod", "chips", "arcade", "board"].filter(function (n) { return (br.getAttribute("data-art") || "").split(" ").indexOf(n) >= 0; });
    var PAL = [["#c2415c", "#fbf6f1", "#2a1d24"], ["#ffc46b", "#1f1430", "#f6eef4"], ["#0b7f70", "#eef8f4", "#12332e"], ["#2f5fe0", "#ffffff", "#131a2c"]];
    var st = { h: h.textContent, p: p.textContent, pal: 0, pics: [0, 1, 2], contact: false }, past = [], timers = [];
    function copy() { return JSON.parse(JSON.stringify(st)); }
    function keep() { past.push(copy()); if (past.length > 60) past.shift(); undo.disabled = false; }
    function span(tag, text) { var n = doc.createElement(tag); n.textContent = text; return n; }
    function draw() {
      if (h.textContent !== st.h) h.textContent = st.h; if (p.textContent !== st.p) p.textContent = st.p;
      ["--p1", "--p2", "--p3"].forEach(function (v, i) { page.style.setProperty(v, PAL[st.pal][i]); });
      Array.prototype.forEach.call(pics, function (b, i) { b.style.backgroundImage = "url(/assets/library/shop/" + ART[st.pics[i] % ART.length] + ".webp)"; });
      contact.hidden = !st.contact; undo.disabled = !past.length;
      Array.prototype.forEach.call(pals.children, function (b, i) { b.setAttribute("aria-pressed", String(i === st.pal)); });
      code.textContent = "";
      [["b", "<style>"], "\n  body { ", ["em", "background"], ": ", ["s", PAL[st.pal][1]], " }\n  a    { ", ["em", "color"], ": ", ["s", PAL[st.pal][0]], " }\n", ["b", "</style>"], "\n\n", ["b", "<nav>"], "\n  Home  Shop" + (st.contact ? "  Contact" : "") + "\n", ["b", "</nav>"], "\n\n", ["b", "<h1>"], ["i", st.h], ["b", "</h1>"], "\n", ["b", "<p>"], st.p, ["b", "</p>"], "\n"]
        .concat(st.pics.reduce(function (a, i) { return a.concat(["\n", ["b", "<img "], ["em", "src"], "=", ["s", '"' + ART[i % ART.length] + '.webp"'], ["b", ">"]]); }, []))
        .forEach(function (x) { code.appendChild(typeof x === "string" ? doc.createTextNode(x) : span(x[0], x[1])); });
    }
    [[h, "h", 60], [p, "p", 160]].forEach(function (e) {
      var n = e[0], start = null; n.setAttribute("contenteditable", "plaintext-only"); if (n.contentEditable !== "plaintext-only") n.setAttribute("contenteditable", "true");
      n.setAttribute("role", "textbox"); n.setAttribute("spellcheck", "false");
      n.addEventListener("focus", function () { start = copy(); });
      n.addEventListener("beforeinput", function (ev) { if (/^insert/.test(ev.inputType) && (ev.inputType === "insertParagraph" || ev.inputType === "insertLineBreak" || n.textContent.length >= e[2])) ev.preventDefault(); });
      n.addEventListener("paste", function (ev) { ev.preventDefault(); var t = ((ev.clipboardData || {}).getData ? ev.clipboardData.getData("text/plain") : "").replace(/\s+/g, " ").slice(0, Math.max(0, e[2] - n.textContent.length)); if (t) doc.execCommand("insertText", false, t); });
      n.addEventListener("input", function () { if (start) { past.push(start); start = null; } st[e[1]] = n.textContent.replace(/\n/g, " "); undo.disabled = false; draw(); });
      n.addEventListener("keydown", function (ev) { ev.stopPropagation(); if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); n.blur(); } });
      n.addEventListener("blur", function () { if (!n.textContent.trim()) { st[e[1]] = e[1] === "h" ? "Your heading" : "Your words"; draw(); } });
    });
    function picture(i) { keep(); st.pics[i] = (st.pics[i] + 3) % ART.length; draw(); Site.sfx("tap"); }
    Array.prototype.forEach.call(pics, function (b, i) { b.addEventListener("click", function () { picture(i); }); });
    var nextPic = 0;
    var DO = {
      words: function () { h.focus(); var r = doc.createRange(), s = getSelection(); r.selectNodeContents(h); s.removeAllRanges(); s.addRange(r); },
      picture: function () { picture(nextPic); nextPic = (nextPic + 1) % 3; },
      page: function () { if (!st.contact) { keep(); st.contact = true; draw(); contact.classList.add("ws-new"); hint.textContent = "A Contact page, already in the menu."; } else hint.textContent = "The Contact page is already in the menu."; },
      colors: function () { pals.hidden = !pals.hidden; q('[data-ws="colors"]').setAttribute("aria-expanded", String(!pals.hidden)); },
      undo: function () { if (past.length) { st = past.pop(); draw(); } },
      online: function () {
        timers.forEach(clearTimeout); go.hidden = false; go.classList.remove("is-live"); var ps = go.querySelectorAll("p"); Array.prototype.forEach.call(ps, function (n) { n.classList.remove("is-done"); });
        var d = Site.reducedMotion ? 0 : 620; timers = Array.prototype.map.call(ps, function (n, i) { return setTimeout(function () { n.classList.add("is-done"); if (i === ps.length - 1) { go.classList.add("is-live"); go.querySelector("button").focus({ preventScroll: true }); Site.sfx("tap"); } }, d * (i + 1)); });
      },
      back: function () { go.hidden = true; q('[data-ws="online"]').focus({ preventScroll: true }); }
    };
    br.addEventListener("click", function (e) { var b = e.target.closest("[data-ws]"); if (b && DO[b.getAttribute("data-ws")]) { if (b.getAttribute("data-ws") !== "online") Site.sfx("tap"); DO[b.getAttribute("data-ws")](); } });
    Array.prototype.forEach.call(pals.children, function (b, i) { b.addEventListener("click", function () { if (st.pal !== i) { keep(); st.pal = i; draw(); } }); });
    pro.addEventListener("click", function () { var on = pro.getAttribute("aria-checked") !== "true"; pro.setAttribute("aria-checked", String(on)); body.classList.toggle("is-pro", on); code.hidden = !on; Site.sfx("tap"); });
    draw();
  }, "ws:try");
})();
