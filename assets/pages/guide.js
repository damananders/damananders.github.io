/* The No-AI How-To Guide (/guide/). Renders window.GUIDE (guide/guide-data.js, built by tools/make-guide.py) into three
 * views: Read (contents rail, sections, step checkboxes, glossary words explained on hover), Browse (a sortable,
 * filterable table of every section) and Glossary (search, topics, A-Z). The address hash keeps your place:
 * #browse, #glossary, #glossary/<term>, #s-2-1. Everything is local; nothing is sent anywhere. */
(function () {
  "use strict";
  var G = window.GUIDE;
  var root = document.getElementById("gd-app");
  if (!G || !root) return;

  /* ---------- small helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("site.guide." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("site.guide." + k, JSON.stringify(v)); } catch (e) {} }
  };
  function svg(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; }
  var IC = {
    read: svg('<path d="M3 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>'),
    browse: svg('<path d="M4 6h16M4 12h16M4 18h10"/>'),
    gloss: svg('<path d="M4 19V5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h12"/><path d="M9 7h6M9 11h4"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    fold: svg('<path d="m6 9 6 6 6-6"/>'),
    check: svg('<path d="m5 12 5 5 9-10"/>'),
    expand: svg('<path d="M7 9l5-5 5 5M7 15l5 5 5-5"/>'),
    collapse: svg('<path d="M7 4l5 5 5-5M7 20l5-5 5 5"/>'),
    words: svg('<path d="M4 20h16M6 16l6-12 6 12M8.5 11h7"/>'),
    print: svg('<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/>')
  };
  var sections = G.sections, parts = G.parts, gloss = G.glossary;
  var partById = {}; parts.forEach(function (p) { partById[p.id] = p; });
  var secById = {}; sections.forEach(function (s, i) { s.order = i; secById[s.id] = s; });
  var KIND_ORDER = ["Start", "Setup", "Game", "Server", "PlayStation", "App", "Web", "Community", "Fortnite", "Housekeeping", "Reference"];

  /* ---------- toolbar ---------- */
  var tabs = [["read", "Read", IC.read], ["browse", "Browse", IC.browse], ["glossary", "Glossary", IC.gloss]];
  var tabBtns = {};
  var tabBar = h("div", { class: "gd-tabs", role: "tablist", "aria-label": "Guide views" }, tabs.map(function (t) {
    var b = h("button", { class: "gd-tab", role: "tab", id: "gd-tab-" + t[0], "aria-controls": "gd-view-" + t[0], html: t[2] + "<span>" + t[1] + "</span>",
      onclick: function () { go(t[0] === "read" ? "" : t[0]); } });
    tabBtns[t[0]] = b; return b;
  }));
  var q = h("input", { type: "search", placeholder: "Search the guide, e.g. \"backup\" or \"Ghidra\"", "aria-label": "Search the guide", autocomplete: "off", spellcheck: "false" });
  var count = h("span", { class: "gd-count", "aria-live": "polite" });
  var fsBtnDown = h("button", { class: "gd-icon", title: "Smaller text", "aria-label": "Smaller text", text: "A-", onclick: function () { setFs(-1); } });
  var fsBtnUp = h("button", { class: "gd-icon", title: "Bigger text", "aria-label": "Bigger text", text: "A+", onclick: function () { setFs(1); } });
  var foldAll = h("button", { class: "gd-icon", title: "Collapse every section", html: IC.collapse + "<span>Collapse</span>", onclick: function () { setAllFolded(true); } });
  var openAll = h("button", { class: "gd-icon", title: "Expand every section", html: IC.expand + "<span>Expand</span>", onclick: function () { setAllFolded(false); } });
  var wordsBtn = h("button", { class: "gd-icon", title: "Explain glossary words when you point at them", "aria-pressed": "true", html: IC.words + "<span>Words</span>", onclick: function () { setWords(wordsBtn.getAttribute("aria-pressed") !== "true"); } });
  var printBtn = h("button", { class: "gd-icon", title: "Print or save as PDF", "aria-label": "Print or save as PDF", html: IC.print, onclick: function () { setAllFolded(false); window.print(); } });
  var readTools = h("div", { class: "gd-tools" }, [fsBtnDown, fsBtnUp, foldAll, openAll, wordsBtn, printBtn]);
  var bar = h("div", { class: "gd-bar gd-glass" }, [tabBar, h("label", { class: "gd-search", html: IC.search }, [q]), count, readTools]);

  /* ---------- Read view ---------- */
  function dots(n) { var s = ""; for (var i = 1; i <= 5; i++) s += i <= n ? "●" : "<s>●</s>"; return s; }
  var DIFF = ["", "Beginner", "Easy", "Medium", "Hard", "Expert"];
  function tocList() {
    var ol = h("ol");
    parts.forEach(function (p) {
      var secs = sections.filter(function (s) { return s.part === p.id; });
      var li = h("li", { class: "gd-toc__part", "data-part": p.id });
      var btn = h("button", { class: "gd-toc__pbtn", "aria-expanded": "true", html: "<i aria-hidden='true'>▾</i>", onclick: function () {
        var closed = li.classList.toggle("is-closed"); btn.setAttribute("aria-expanded", closed ? "false" : "true");
      } });
      btn.appendChild(document.createTextNode((p.num && p.num !== p.label ? (/^[A-Z]$/.test(p.num) ? "Appendix " : "") + p.num + ". " : "") + p.title));
      li.appendChild(btn);
      var sub = h("ol");
      secs.forEach(function (s) {
        sub.appendChild(h("li", null, [h("a", { href: "#" + s.id, "data-sec": s.id, html: "<span>" + (/^\d/.test(s.num) ? s.num : "") + "</span>" }, [s.title])]));
      });
      li.appendChild(sub); ol.appendChild(li);
    });
    return ol;
  }
  var toc = h("nav", { class: "gd-toc gd-glass", "aria-label": "Contents" }, [h("h2", { text: "Contents" }), tocList()]);
  var tocMobile = h("details", { class: "gd-toc-mobile gd-glass" }, [h("summary", { text: "Contents (tap to open)" }), h("nav", { class: "gd-toc", "aria-label": "Contents" }, [tocList()])]);
  var content = h("div", { class: "gd-content" }, [tocMobile]);
  var lastPart = null, secEls = {};
  var folded = store.get("folded", {});
  sections.forEach(function (s) {
    if (s.part !== lastPart) {
      lastPart = s.part; var p = partById[s.part];
      if (p && (p.intro || sections.filter(function (x) { return x.part === p.id; }).length > 1)) {
        var label = /^\d+$/.test(p.num) ? "Part " + p.num : /^[A-Z]$/.test(p.num) ? "Appendix " + p.num : "";
        content.appendChild(h("header", { class: "gd-partintro", id: p.id, html: "<h2>" + (label ? "<small>" + label + "</small>" : "") + esc(p.title) + "</h2>" + (p.intro || "") }));
      }
    }
    var head = h("div", { class: "gd-sec__head" }, [
      h("div", { class: "gd-num", text: s.num === "intro" ? "i" : s.num, "aria-hidden": "true" }),
      h("div", { class: "gd-sec__title" }, [
        h("h3", { text: s.title }),
        h("div", { class: "gd-chips" }, [
          h("span", { class: "gd-chip", text: s.kind }),
          h("span", { class: "gd-chip", title: "Difficulty: " + DIFF[s.difficulty], html: '<span class="gd-dots" aria-hidden="true">' + dots(s.difficulty) + "</span> " + DIFF[s.difficulty] }),
          s.size ? h("span", { class: "gd-chip", text: s.size }) : null,
          s.status ? h("span", { class: "gd-chip", text: s.status }) : null,
          h("span", { class: "gd-chip", text: Math.max(1, Math.round(s.words / 200)) + " min read" })
        ])
      ]),
      h("button", { class: "gd-fold", "aria-label": "Show or hide " + s.title, "aria-expanded": "true", html: IC.fold, onclick: function () { fold(s.id, !art.classList.contains("is-folded")); } })
    ]);
    var body = h("div", { class: "gd-body", html: s.html });
    var art = h("article", { class: "gd-sec gd-glass", id: s.id, "aria-label": s.title }, [head, body]);
    if (folded[s.id]) { art.classList.add("is-folded"); head.querySelector(".gd-fold").setAttribute("aria-expanded", "false"); }
    secEls[s.id] = art; content.appendChild(art);
  });
  /* one part at a time: a shelf with a book for each part, and a way on to the next one at the end */
  var partOn = store.get("part", parts[0].id); if (!partById[partOn]) partOn = parts[0].id;
  var books = {}, shelf = h("div", { class: "gd-shelf", role: "group", "aria-label": "Parts of the guide" }, parts.map(function (p, i) {
    var mins = Math.max(1, Math.round(sections.reduce(function (a, s) { return a + (s.part === p.id ? s.words : 0); }, 0) / 200));
    var b = h("button", { type: "button", class: "gd-book gd-book--" + (i % 6), style: "--h:" + (82 + (i * 37) % 17) + "%", onclick: function () { openPart(p.id, true); } }, [
      h("b", { text: p.num || "i", "aria-hidden": "true" }), h("span", { text: p.title.replace(/\s*\(.*\)$/, "") }), h("small", { text: mins + " min" })]);
    books[p.id] = b; return b;
  }));
  var turn = h("div", { class: "gd-turn" });
  content.appendChild(turn);
  function openPart(id, jump) {
    if (!partById[id]) return;
    partOn = id; store.set("part", id);
    sections.forEach(function (s) { secEls[s.id].classList.toggle("is-off", s.part !== id); });
    $$(".gd-partintro", content).forEach(function (p) { p.classList.toggle("is-off", p.id !== id); });
    parts.forEach(function (p) { books[p.id].setAttribute("aria-pressed", p.id === id ? "true" : "false"); });
    $$(".gd-toc__part").forEach(function (li) { var on = li.getAttribute("data-part") === id; li.classList.toggle("is-closed", !on); li.querySelector(".gd-toc__pbtn").setAttribute("aria-expanded", on ? "true" : "false"); });
    turn.innerHTML = "";
    var i = parts.indexOf(partById[id]);
    [[parts[i - 1], "Back to"], [parts[i + 1], "Next"]].forEach(function (t, n) {
      if (t[0]) turn.appendChild(h("button", { type: "button", class: "gd-turn__b" + (n ? " is-next" : ""), onclick: function () { openPart(t[0].id, true); } }, [h("small", { text: t[1] }), h("b", { text: t[0].title })]));
    });
    if (jump) { if (/^#s-/.test(location.hash)) history.replaceState(null, "", location.pathname); if (q.value) { q.value = ""; runSearch(); } window.scrollTo({ top: readView.getBoundingClientRect().top + window.scrollY - 150 }); }
  }
  var noHits = h("p", { class: "gd-empty", hidden: true, text: "Nothing matches that search. Try a shorter word." });
  content.appendChild(noHits);
  var readView = h("section", { id: "gd-view-read", role: "tabpanel", "aria-labelledby": "gd-tab-read", class: "gd-read" }, [shelf, toc, content]);
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function fold(id, on) {
    var el = secEls[id]; if (!el) return;
    el.classList.toggle("is-folded", on);
    el.querySelector(".gd-fold").setAttribute("aria-expanded", on ? "false" : "true");
    if (on) folded[id] = 1; else delete folded[id];
    store.set("folded", folded);
  }
  function setAllFolded(on) { sections.forEach(function (s) { fold(s.id, on); }); }

  /* Step checkboxes on numbered steps that sit directly in a section (not inside tables or notes). */
  var done = store.get("steps", {});
  $$(".gd-body > ol, .gd-body li > ol", content).forEach(function (ol, oi) {
    var sec = ol.closest(".gd-sec"); ol.classList.add("gd-steps");
    var start = parseInt(ol.getAttribute("start") || "1", 10);
    if (start !== 1) ol.style.counterReset = "gd-step " + (start - 1);
    $$(":scope > li", ol).forEach(function (li, li_i) {
      var key = sec.id + ":" + oi + ":" + li_i;
      var b = h("button", { class: "gd-step", "aria-pressed": done[key] ? "true" : "false", title: "Mark this step done", "aria-label": "Mark step done", html: IC.check, onclick: function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", on ? "true" : "false"); li.classList.toggle("is-done", on);
        if (on) done[key] = 1; else delete done[key]; store.set("steps", done);
      } });
      if (done[key]) li.classList.add("is-done");
      li.insertBefore(b, li.firstChild);
    });
  });

  /* Glossary words explained in the text: the first use of each term in each section gets a dotted underline. */
  var termList = gloss.map(function (g) { return { term: g.term, key: g.term.replace(/\s*\(.*?\)\s*/g, "").split(/\s*\/\s*/)[0].trim(), def: g.def }; })
    .filter(function (t) { return t.key.length >= 3; })
    .sort(function (a, b) { return b.key.length - a.key.length; });
  var defByKey = {}; termList.forEach(function (t) { defByKey[t.key.toLowerCase()] = t; });
  var termRe = new RegExp("\\b(" + termList.map(function (t) { return t.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")\\b", "i");
  function markTerms() {
    sections.forEach(function (s) {
      if (s.num === "0.3") return;
      var seen = {};
      var walker = document.createTreeWalker(secEls[s.id].querySelector(".gd-body"), NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) { return n.parentNode.closest("code,pre,a,h3,h4,th,.gd-term,.gd-step") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
      });
      var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (n) {
        var text = n.nodeValue, m, frag = null, last = 0, guard = 0;
        var re = new RegExp(termRe.source, "gi");
        while ((m = re.exec(text)) && guard++ < 20) {
          var k = m[1].toLowerCase(); if (seen[k] || !defByKey[k]) continue;
          // Keep short all-caps terms (exe, DLL, SQL...) case-exact so ordinary words don't light up.
          if (m[1].length <= 4 && defByKey[k].key !== m[1] && defByKey[k].key.toUpperCase() !== m[1]) continue;
          seen[k] = 1; frag = frag || document.createDocumentFragment();
          frag.appendChild(document.createTextNode(text.slice(last, m.index)));
          frag.appendChild(h("span", { class: "gd-term", tabindex: "0", "data-term": defByKey[k].term, text: m[1] }));
          last = m.index + m[1].length;
        }
        if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); n.parentNode.replaceChild(frag, n); }
      });
    });
  }
  var tip = h("div", { class: "gd-tip", role: "tooltip" });
  document.body.appendChild(tip);
  var gByTerm = {}; gloss.forEach(function (g) { gByTerm[g.term] = g; });
  function showTip(el) {
    var g = gByTerm[el.getAttribute("data-term")]; if (!g) return;
    tip.innerHTML = "<b>" + esc(g.term) + "</b>" + g.def;
    var r = el.getBoundingClientRect(); tip.classList.add("is-on");
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = Math.min(Math.max(8, r.left), window.innerWidth - tw - 8), y = r.bottom + 8;
    if (y + th > window.innerHeight - 8) y = r.top - th - 8;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  function hideTip() { tip.classList.remove("is-on"); }
  content.addEventListener("mouseover", function (e) { var t = e.target.closest && e.target.closest(".gd-term"); if (t) showTip(t); });
  content.addEventListener("mouseout", function (e) { if (e.target.closest && e.target.closest(".gd-term")) hideTip(); });
  content.addEventListener("focusin", function (e) { if (e.target.classList.contains("gd-term")) showTip(e.target); });
  content.addEventListener("focusout", hideTip);
  content.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".gd-term"); if (!t) return;
    go("glossary/" + encodeURIComponent(t.getAttribute("data-term")));
  });
  window.addEventListener("scroll", hideTip, { passive: true });
  function setWords(on) {
    wordsBtn.setAttribute("aria-pressed", on ? "true" : "false"); store.set("words", on);
    if (on && !$(".gd-term", content)) markTerms();
    if (!on) $$(".gd-term", content).forEach(function (t) { t.replaceWith(document.createTextNode(t.textContent)); });
    content.normalize();
  }

  /* Text size */
  var fs = store.get("fs", 0);
  function setFs(d) { fs = Math.max(-2, Math.min(4, fs + d)); store.set("fs", fs); root.style.setProperty("--gd-fs", (1.02 + fs * 0.08).toFixed(2) + "rem"); }
  setFs(0);

  /* Scroll spy: highlight where you are in the contents rail. */
  var tocLinks = $$("a[data-sec]", toc);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.toggle("is-here", a.getAttribute("data-sec") === e.target.id); });
        var here = $("a.is-here", toc); if (here && toc.scrollHeight > toc.clientHeight) {
          var r = here.getBoundingClientRect(), tr = toc.getBoundingClientRect();
          if (r.top < tr.top || r.bottom > tr.bottom) toc.scrollTop += r.top - tr.top - tr.height / 3;
        }
      });
    }, { rootMargin: "-30% 0px -65% 0px" });
    sections.forEach(function (s) { io.observe(secEls[s.id]); });
  }

  /* ---------- Browse view ---------- */
  var kinds = KIND_ORDER.filter(function (k) { return sections.some(function (s) { return s.kind === k; }); });
  var kindOn = null, sortKey = "order", sortDir = 1;
  var pills = h("div", { class: "gd-filters", role: "group", "aria-label": "Filter by kind" });
  function drawPills() {
    pills.innerHTML = "";
    [["All", null]].concat(kinds.map(function (k) { return [k, k]; })).forEach(function (k) {
      var n = sections.filter(function (s) { return !k[1] || s.kind === k[1]; }).length;
      pills.appendChild(h("button", { class: "gd-pill", "aria-pressed": kindOn === k[1] ? "true" : "false", html: esc(k[0]) + "<small>" + n + "</small>", onclick: function () { kindOn = k[1]; drawPills(); drawTable(); } }));
    });
  }
  var COLS = [["order", "#", "gd-c-num"], ["title", "Section", "gd-c-title"], ["kind", "Kind", "gd-c-kind"], ["difficulty", "Difficulty", "gd-c-diff"], ["words", "Length", "gd-c-size"], ["status", "Status", "gd-c-status"]];
  var thead = h("thead"), tbody = h("tbody");
  function drawHead() {
    thead.innerHTML = "";
    thead.appendChild(h("tr", null, COLS.map(function (c) {
      var th = h("th", { class: c[2], scope: "col", "aria-sort": sortKey === c[0] ? (sortDir > 0 ? "ascending" : "descending") : null });
      th.appendChild(h("button", { text: c[1], onclick: function () { if (sortKey === c[0]) sortDir = -sortDir; else { sortKey = c[0]; sortDir = 1; } drawHead(); drawTable(); } }));
      return th;
    })));
  }
  function val(s, k) { return k === "kind" ? KIND_ORDER.indexOf(s.kind) * 1000 + s.order : k === "title" ? s.title.toLowerCase() : k === "status" ? (s.status || "").toLowerCase() : s[k]; }
  function drawTable() {
    var terms = words(q.value);
    var rows = sections.filter(function (s) { return (!kindOn || s.kind === kindOn) && matches(s, terms); })
      .sort(function (a, b) { var x = val(a, sortKey), y = val(b, sortKey); return (x < y ? -1 : x > y ? 1 : a.order - b.order) * sortDir; });
    tbody.innerHTML = "";
    rows.forEach(function (s) {
      var tr = h("tr", { tabindex: "0", onclick: function () { go(s.id); }, onkeydown: function (e) { if (e.key === "Enter") go(s.id); } }, [
        h("td", { class: "gd-c-num", text: s.num === "intro" ? "i" : s.num }),
        h("td", { class: "gd-c-title", html: "<b>" + esc(s.title) + "</b>" + (s.motive ? "<span>" + esc(s.motive.length > 170 ? s.motive.slice(0, 167) + "..." : s.motive) + "</span>" : "") }),
        h("td", { class: "gd-c-kind", text: s.kind }),
        h("td", { class: "gd-c-diff", html: '<span class="gd-dots" aria-hidden="true">' + dots(s.difficulty) + "</span><br>" + DIFF[s.difficulty] }),
        h("td", { class: "gd-c-size", text: Math.max(1, Math.round(s.words / 200)) + " min" + (s.size ? " · " + s.size : "") }),
        h("td", { class: "gd-c-status", text: s.status || "" })
      ]);
      tbody.appendChild(tr);
    });
    if (!rows.length) tbody.appendChild(h("tr", null, [h("td", { colspan: "6", class: "gd-empty", text: "Nothing matches. Clear the search or pick All." })]));
    if (view === "browse") count.textContent = rows.length + " of " + sections.length + " sections";
  }
  drawPills(); drawHead();
  var browseView = h("section", { id: "gd-view-browse", role: "tabpanel", "aria-labelledby": "gd-tab-browse", class: "gd-browse", hidden: true }, [
    pills, h("div", { class: "gd-tablewrap" }, [h("table", null, [thead, tbody])])
  ]);

  /* ---------- Glossary view ---------- */
  var topics = []; gloss.forEach(function (g) { if (topics.indexOf(g.topic) < 0) topics.push(g.topic); });
  var topicOn = null, letterOn = null;
  var gPills = h("div", { class: "gd-filters", role: "group", "aria-label": "Filter by topic" });
  var letters = h("div", { class: "gd-letters", role: "group", "aria-label": "Jump to a letter" });
  var gGrid = h("div", { class: "gd-gloss" });
  var gEls = {};
  gloss.slice().sort(function (a, b) { return a.term.toLowerCase() < b.term.toLowerCase() ? -1 : 1; }).forEach(function (g) {
    var el = h("article", { class: "gd-word gd-glass", id: "g-" + g.term.toLowerCase().replace(/[^a-z0-9]+/g, "-"), html: "<h3>" + esc(g.term) + "</h3><p>" + g.def + "</p><small>" + esc(g.topic || "") + "</small>" });
    gEls[g.term] = el; gGrid.appendChild(el);
  });
  function drawGPills() {
    gPills.innerHTML = "";
    [["All topics", null]].concat(topics.map(function (t) { return [t, t]; })).forEach(function (t) {
      var n = gloss.filter(function (g) { return !t[1] || g.topic === t[1]; }).length;
      gPills.appendChild(h("button", { class: "gd-pill", "aria-pressed": topicOn === t[1] ? "true" : "false", html: esc(t[0]) + "<small>" + n + "</small>", onclick: function () { topicOn = t[1]; drawGPills(); drawGloss(); } }));
    });
  }
  function firstLetter(t) { var c = t.replace(/^[^a-z0-9]+/i, "").charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : "#"; }
  function drawLetters() {
    letters.innerHTML = "";
    var have = {}; gloss.forEach(function (g) { if (!topicOn || g.topic === topicOn) have[firstLetter(g.term)] = 1; });
    ["All"].concat("#ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")).forEach(function (L) {
      var on = L === "All" ? letterOn === null : letterOn === L;
      letters.appendChild(h("button", { "aria-pressed": on ? "true" : "false", disabled: L !== "All" && !have[L], style: L === "All" ? "width:auto;padding:0 12px" : null, text: L,
        onclick: function () { letterOn = L === "All" ? null : L; drawLetters(); drawGloss(); } }));
    });
  }
  function drawGloss() {
    var terms = words(q.value), n = 0;
    gloss.forEach(function (g) {
      var show = (!topicOn || g.topic === topicOn) && (!letterOn || firstLetter(g.term) === letterOn) &&
        terms.every(function (w) { return (g.term + " " + g.def).toLowerCase().indexOf(w) >= 0; });
      gEls[g.term].hidden = !show; if (show) n++;
    });
    gEmpty.hidden = n > 0;
    if (view === "glossary") count.textContent = n + " of " + gloss.length + " words";
  }
  var gEmpty = h("p", { class: "gd-empty", hidden: true, text: "No word matches. Clear the search, pick All topics, or pick All letters." });
  drawGPills(); drawLetters();
  var glossView = h("section", { id: "gd-view-glossary", role: "tabpanel", "aria-labelledby": "gd-tab-glossary", hidden: true }, [gPills, letters, gGrid, gEmpty]);

  /* ---------- search (shared) ---------- */
  function words(v) { return v.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 1; }); }
  var textCache = {};
  function secText(s) { return textCache[s.id] || (textCache[s.id] = (s.title + " " + secEls[s.id].querySelector(".gd-body").textContent).toLowerCase()); }
  function matches(s, terms) { if (!terms.length) return true; var t = secText(s); return terms.every(function (w) { return t.indexOf(w) >= 0; }); }
  function clearMarks() { $$("mark.gd-hit", content).forEach(function (m) { m.replaceWith(document.createTextNode(m.textContent)); }); content.normalize(); }
  function markHits(el, terms) {
    var re = new RegExp("(" + terms.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "gi");
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode.closest(".gd-step,button") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      if (!re.test(n.nodeValue)) return; re.lastIndex = 0;
      var span = document.createElement("span"); span.innerHTML = esc(n.nodeValue).replace(re, '<mark class="gd-hit">$1</mark>');
      var frag = document.createDocumentFragment(); while (span.firstChild) frag.appendChild(span.firstChild);
      n.parentNode.replaceChild(frag, n);
    });
  }
  var searchTimer = 0;
  function runSearch() {
    var terms = words(q.value);
    if (view === "read") {
      readView.classList.toggle("is-searching", terms.length > 0);   /* a search looks through every part */
      clearMarks(); var n = 0;
      sections.forEach(function (s) {
        var ok = matches(s, terms); secEls[s.id].classList.toggle("is-hidden", !ok); if (ok) n++;
        if (ok && terms.length) { secEls[s.id].classList.remove("is-folded"); markHits(secEls[s.id].querySelector(".gd-body"), terms); }
      });
      $$(".gd-partintro", content).forEach(function (p) { p.hidden = terms.length > 0; });
      tocLinks.concat($$("a[data-sec]", tocMobile)).forEach(function (a) { a.classList.toggle("is-hidden", !matches(secById[a.getAttribute("data-sec")], terms)); });
      noHits.hidden = n > 0;
      count.textContent = terms.length ? n + " of " + sections.length + " sections" : sections.length + " sections";
      if (!terms.length) sections.forEach(function (s) { if (folded[s.id]) secEls[s.id].classList.add("is-folded"); });
    } else if (view === "browse") drawTable();
    else drawGloss();
  }
  q.addEventListener("input", function () { clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 160); });
  q.addEventListener("keydown", function (e) { if (e.key === "Escape") { q.value = ""; runSearch(); } });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/input|textarea/i.test((document.activeElement || {}).tagName || "")) { e.preventDefault(); q.focus(); }
  });

  /* ---------- views and the address hash ---------- */
  var view = "read";
  function show(v) {
    var changed = v !== view; view = v;
    readView.hidden = v !== "read"; browseView.hidden = v !== "browse"; glossView.hidden = v !== "glossary";
    readTools.hidden = v !== "read";
    Object.keys(tabBtns).forEach(function (k) { tabBtns[k].setAttribute("aria-selected", k === v ? "true" : "false"); tabBtns[k].tabIndex = k === v ? 0 : -1; });
    q.placeholder = v === "glossary" ? "Search words, e.g. \"DLL\" or \"port\"" : v === "browse" ? "Filter sections, e.g. \"server\"" : "Search the guide, e.g. \"backup\" or \"Ghidra\"";
    if (changed || v !== "read") runSearch(); else runSearch();
  }
  function go(hash) { if (("#" + hash) === location.hash || (!hash && !location.hash)) route(); else location.hash = hash; }
  function route() {
    var hs = decodeURIComponent(location.hash.slice(1));
    if (hs === "browse") { show("browse"); scrollToBar(); }
    else if (hs === "glossary" || hs.indexOf("glossary/") === 0) {
      show("glossary");
      var term = hs.slice(9);
      if (term && gEls[term]) {
        topicOn = null; letterOn = null; q.value = ""; drawGPills(); drawLetters(); drawGloss();
        var el = gEls[term]; el.scrollIntoView({ block: "center" }); el.classList.add("is-flash"); setTimeout(function () { el.classList.remove("is-flash"); }, 1600);
      } else scrollToBar();
    } else {
      show("read");
      var target = hs && (document.getElementById(hs));
      if (target) {
        var sec = target.closest(".gd-sec");
        if (sec && sec.classList.contains("is-hidden")) { q.value = ""; runSearch(); }
        var part = sec ? secById[sec.id].part : partById[hs] ? hs : null;
        if (part && part !== partOn) openPart(part);
        if (sec) fold(sec.id, false);
        tocMobile.open = false;
        requestAnimationFrame(function () { target.scrollIntoView({ block: "start" }); });
      }
    }
  }
  function scrollToBar() { var t = root.getBoundingClientRect().top; if (t < 0 || t > window.innerHeight * 0.6) window.scrollTo({ top: window.scrollY + t - 80 }); }
  tabBar.addEventListener("keydown", function (e) {
    var order = ["read", "browse", "glossary"], i = order.indexOf(view);
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var n = order[(i + (e.key === "ArrowRight" ? 1 : 2)) % 3]; go(n === "read" ? "" : n); tabBtns[n].focus(); }
  });
  window.addEventListener("hashchange", route);

  openPart(partOn);
  root.appendChild(bar); root.appendChild(readView); root.appendChild(browseView); root.appendChild(glossView);
  if (store.get("words", true)) markTerms(); else wordsBtn.setAttribute("aria-pressed", "false");
  route();

  /* Hero numbers */
  var st = document.getElementById("gd-stats");
  if (st) st.innerHTML = "<li><b>" + parts.filter(function (p) { return /^\d+$/.test(p.num); }).length + "</b> parts</li><li><b>" + sections.length + "</b> sections</li><li><b>" +
    gloss.length + "</b> words explained</li><li><b>" + Math.round(sections.reduce(function (a, s) { return a + s.words; }, 0) / 1000) + "k</b> words</li>" +
    (G.updated ? "<li>Updated <b>" + esc(G.updated) + "</b></li>" : "");
})();
