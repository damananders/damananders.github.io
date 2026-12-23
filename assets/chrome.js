/* Site chrome: the interface layer shared by every page (styles in chrome.css, overview in assets/README.md).
 *
 *   header     makes the existing <nav> sticky, shrinks it after a little scrolling, keeps --sx-header-h current
 *   skip link  "Skip to content" as the first focusable element
 *   theme      sun / moon button in Site.tools() (order 10)
 *   settings   gear button (order 20) and the panel that draws Site.settings.list()
 *   top        floating back-to-top button
 *
 * Every part is wrapped in Site.ready so one failure cannot stop the rest, and each can be switched off in
 * site-config.js with features.stickyHeader / skipLink / themeToggle / settingsPanel / backToTop = false
 * (all default to on). If this file never loads, the pages are simply the plain pages they were.
 *
 * Settings rows come from Site.settings.register(row) (see README). Besides the documented fields the panel
 * also understands, for rows that need it:
 *   on / off      the stored values a toggle switches between (default true / false)
 *   get(), set(v) read / write the value yourself instead of Site.pref(row.pref)
 *   disabled()    return true to show the control but not let it change
 *   hint          may be a function returning the text
 */
(function () {
  "use strict";
  if (!window.Site) return;

  var Site = window.Site, root = document.documentElement, el = Site.el, svg = Site.svg;
  var nav = document.querySelector(".wrap > nav") || document.querySelector("nav");
  root.classList.add("ch-js");

  /* Site accent colour: the owner can set one in the control panel (config appearance.accent). Blank keeps the
     built-in maroon that lives in the CSS. Applied here because this file loads on every page and self-heals
     through the service worker, so a new colour reaches the whole site without a version bump. */
  (function applyAccent() {
    try {
      var a = (Site.config && Site.config.appearance) || {}, c = typeof a.accent === "string" ? a.accent.trim() : "";
      if (!/^#[0-9a-fA-F]{6}$/.test(c)) { root.style.removeProperty("--sx-accent"); root.style.removeProperty("--sx-on-accent"); return; }
      root.style.setProperty("--sx-accent", c);
      var r = parseInt(c.slice(1, 3), 16), g = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5, 7), 16);
      var lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      root.style.setProperty("--sx-on-accent", lum > 0.6 ? "#06090c" : "#fff");
    } catch (e) {}
  })();

  function feat(name) { var f = (Site.config && Site.config.features) || {}; return f[name] !== false; }
  function sfx(name) { try { Site.sfx(name); } catch (e) {} }
  function focusQuietly(n) { if (!n) return; try { n.focus({ preventScroll: true }); } catch (e) { try { n.focus(); } catch (e2) {} } }
  function scrollY() { return window.pageYOffset || root.scrollTop || 0; }

  /* Icons: plain original line drawings on the shared 24x24 grid. */
  var ICON = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
    moon: '<path d="M20.2 13.6A8.4 8.4 0 1 1 10.4 3.8a7 7 0 0 0 9.8 9.8Z"/>',
    gear: '<path d="M9.8 5L10.1 2.6L13.9 2.6L14.2 5L15.4 5.5L17.3 4L20 6.7L18.5 8.6L19 9.8L21.4 10.1L21.4 13.9L19 14.2L18.5 15.4L20 17.3L17.3 20L15.4 18.5L14.2 19L13.9 21.4L10.1 21.4L9.8 19L8.6 18.5L6.7 20L4 17.3L5.5 15.4L5 14.2L2.6 13.9L2.6 10.1L5 9.8L5.5 8.6L4 6.7L6.7 4L8.6 5.5Z"/><circle cx="12" cy="12" r="3"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    up: '<path d="M12 19V5.5M5.5 12 12 5.5l6.5 6.5"/>',
    share: '<circle cx="6" cy="12" r="2.4"/><circle cx="17.5" cy="5.5" r="2.4"/><circle cx="17.5" cy="18.5" r="2.4"/><path d="M8.2 10.9 15.3 6.6M8.2 13.1l7.1 4.3"/>',
    star: '<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z"/>'
  };

  /* Change the theme with a short cross-fade where the browser supports view transitions; instantly otherwise. */
  function switchTheme(apply) {
    var before = Site.theme.get(), ran = false;
    function run() { if (!ran) { ran = true; apply(); } }
    if (Site.reducedMotion || document.hidden || typeof document.startViewTransition !== "function") { run(); return before !== Site.theme.get(); }
    try {
      root.classList.add("ch-vt");
      var vt = document.startViewTransition(run), done = function () { root.classList.remove("ch-vt"); };
      if (vt && vt.finished) vt.finished.then(done, done); else done();
      if (vt && vt.ready && vt.ready.catch) vt.ready.catch(function () {});
    } catch (e) { root.classList.remove("ch-vt"); run(); }
    return true;
  }

  /* ------------------------------------------------------------------------------------------------
     Settings rows — shared builder. The page settings used to live behind their own gear button; they now
     live inside the radial menu (one button for navigation + settings), so this builder is at module scope
     and makeSettingsRows() mounts a live, self-updating set of rows anywhere.
     ------------------------------------------------------------------------------------------------ */
  function st_read(row) { return typeof row.get === "function" ? row.get() : Site.pref(row.pref); }
  function st_write(row, v) { if (typeof row.set === "function") row.set(v); else Site.setPref(row.pref, v); }
  function st_locked(row) { return typeof row.disabled === "function" && !!row.disabled(); }
  function st_hint(row) { return typeof row.hint === "function" ? row.hint() : row.hint; }

  /* Settings are grouped into labelled sections in the menu. A row's id decides its section; any row whose id
     isn't listed falls into the last ("More") bucket, so a newly registered row still shows up without a code
     change here. Rows keep their registered order within a section (Site.settings.list() is already sorted). */
  var SETTINGS_GROUPS = [
    { label: "Appearance", ids: ["theme", "season", "clock24", "textSize", "contrast", "readFont", "lite", "cursor", "reticle", "glyphs"] },
    { label: "Sound & motion", ids: ["motion", "sfx", "soundscape", "volume"] },
    { label: "More", ids: [] }
  ];
  function settingsGroupIndex(id) {
    for (var g = 0; g < SETTINGS_GROUPS.length; g++) { if (SETTINGS_GROUPS[g].ids.indexOf(id) >= 0) return g; }
    return SETTINGS_GROUPS.length - 1;
  }

  function buildSettingRow(row, n, syncers) {
    if (!row || !row.label || (!row.pref && typeof row.get !== "function")) return null;
    var base = "ch-set-" + n, lid = base + "-l", hid = base + "-h", key = String(row.id);
    var label = el("div", { class: "ch-row__label", id: lid, text: String(row.label) });
    var hint = el("div", { class: "ch-row__hint", id: hid });
    var text = el("div", { class: "ch-row__text" }, label, hint);
    var node = el("div", { class: "ch-row ch-row--" + row.type }, text);
    function syncHint() { var h = st_hint(row); hint.textContent = h ? String(h) : ""; hint.hidden = !h; }

    if (row.type === "toggle") {
      var onV = "on" in row ? row.on : true, offV = "off" in row ? row.off : false;
      var sw = el("button", { type: "button", class: "ch-switch", role: "switch", "aria-checked": "false", "aria-labelledby": lid, "aria-describedby": hid, "data-ch-key": key });
      var isOn = function () { var v = st_read(row); return typeof row.get === "function" ? !!v : v === onV; };
      sw.addEventListener("click", function () {
        if (st_locked(row)) return;
        var next = !isOn(); st_write(row, typeof row.set === "function" ? next : (next ? onV : offV)); sfx("toggle");
      });
      node.appendChild(sw);
      syncers.push(function () {
        sw.setAttribute("aria-checked", String(isOn()));
        if (st_locked(row)) sw.setAttribute("aria-disabled", "true"); else sw.removeAttribute("aria-disabled");
        syncHint();
      });
    } else if (row.type === "choice") {
      var choices = Array.isArray(row.choices) ? row.choices : [];
      if (!choices.length) return null;
      var seg = el("div", { class: "ch-seg", role: "group", "aria-labelledby": lid, "aria-describedby": hid });
      var btns = choices.map(function (c, i) {
        var b = el("button", { type: "button", class: "ch-seg__btn", "aria-pressed": "false", "data-ch-key": key + ":" + i, text: String(c.label != null ? c.label : c.value) });
        b.addEventListener("click", function () { if (st_locked(row) || st_read(row) === c.value) return; st_write(row, c.value); sfx("toggle"); });
        seg.appendChild(b); return b;
      });
      node.appendChild(seg);
      syncers.push(function () {
        var v = st_read(row);
        btns.forEach(function (b, i) { b.setAttribute("aria-pressed", String(choices[i].value === v)); });
        syncHint();
      });
    } else if (row.type === "range") {
      var min = row.min != null ? +row.min : 0, max = row.max != null ? +row.max : 1, step = row.step != null ? +row.step : (max - min) / 20;
      var out = el("span", { class: "ch-row__val", "aria-hidden": "true" });
      var input = el("input", { type: "range", class: "ch-range", min: String(min), max: String(max), step: String(step), "aria-labelledby": lid, "aria-describedby": hid, "data-ch-key": key });
      var show = function (v) {
        var pct = max > min ? Math.max(0, Math.min(1, (v - min) / (max - min))) : 0;
        input.style.setProperty("--ch-fill", (pct * 100).toFixed(1) + "%");
        var txt = max <= 1 && min >= 0 ? Math.round(v * 100) + "%" : String(Math.round(v * 100) / 100);
        out.textContent = txt; input.setAttribute("aria-valuetext", txt);
      };
      input.addEventListener("input", function () { var v = parseFloat(input.value); if (isNaN(v) || st_locked(row)) return; show(v); st_write(row, v); });
      node.appendChild(out); node.appendChild(input);
      syncers.push(function () {
        var v = parseFloat(st_read(row)); if (isNaN(v)) v = min;
        if (document.activeElement !== input || parseFloat(input.value) !== v) input.value = String(v);
        show(v); syncHint();
      });
    } else if (row.type === "custom") {
      /* A row that renders (and keeps in sync) its own control. build() returns the DOM to drop in; the
         optional sync() runs on every panel refresh. Used by the cursor-reticle picker (assets/interact.js). */
      var cnode = null;
      if (typeof row.build === "function") { try { cnode = row.build(); } catch (e) { console.error("[site] custom row", e); } }
      if (!cnode) return null;
      node.appendChild(cnode);
      syncers.push(function () { if (typeof row.sync === "function") { try { row.sync(); } catch (e) {} } syncHint(); });
    } else return null;
    return node;
  }

  /* A live rows container: draw() rebuilds from Site.settings.list(), syncAll() refreshes control states. */
  function makeSettingsRows() {
    var syncers = [], box = el("div", { class: "ch-panel__rows" });
    function syncAll() { syncers.forEach(function (fn) { try { fn(); } catch (e) { console.error("[site] settings row", e); } }); }
    function draw() {
      var act = document.activeElement, key = act && box.contains(act) ? act.getAttribute("data-ch-key") : null;
      syncers.length = 0; box.textContent = "";
      /* Bucket the (already order-sorted) rows into their sections, then render each non-empty section under its
         label. Sections appear in SETTINGS_GROUPS order; rows keep their order within each one. */
      var buckets = [];
      Site.settings.list().forEach(function (row, i) {
        var g = settingsGroupIndex(String(row.id));
        (buckets[g] = buckets[g] || []).push({ row: row, i: i });
      });
      for (var g = 0; g < SETTINGS_GROUPS.length; g++) {
        if (!buckets[g]) continue;
        var built = [];
        buckets[g].forEach(function (e) { var n = null; try { n = buildSettingRow(e.row, e.i, syncers); } catch (err) { console.error("[site] settings row", err); } if (n) built.push(n); });
        if (!built.length) continue;
        var gl = SETTINGS_GROUPS[g] && SETTINGS_GROUPS[g].label;
        if (gl) box.appendChild(el("p", { class: "ch-group__label", text: gl }));
        built.forEach(function (n) { box.appendChild(n); });
      }
      syncAll();
      if (key != null) {
        var again = null;
        Array.prototype.forEach.call(box.querySelectorAll("[data-ch-key]"), function (c) { if (!again && c.getAttribute("data-ch-key") === key) again = c; });
        focusQuietly(again);
      }
    }
    return { box: box, draw: draw, syncAll: syncAll };
  }

  /* ------------------------------------------------------------------------------------------------
     Sticky, shrinking header
     ------------------------------------------------------------------------------------------------ */
  Site.ready(function () {
    if (!nav || !feat("stickyHeader")) return;

    /* Wrap each social button's bare text in a span so CSS can hide it (the button keeps its name for screen readers). */
    Array.prototype.forEach.call(nav.querySelectorAll(".social"), function (b) {
      if (b.querySelector(".ch-label")) return;
      for (var n = b.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3 && n.nodeValue.trim()) { var s = el("span", { class: "ch-label" }); b.insertBefore(s, n); s.appendChild(n); break; }
      }
    });

    var scrolled = false, fullC = 0, pad = 0, toggledAt = -1e9, settleTimer = 0, remeasureTimer = 0, lastW = root.clientWidth, lastHeaderH = -1;

    /* Height of the nav's content (its rows of buttons), straight from layout: fractional, and unaffected by
       transforms on ancestors. The header people see is this plus the fixed padding above and below. */
    function contentH() {
      var cs = getComputedStyle(nav), h = parseFloat(cs.height);
      if (cs.boxSizing === "border-box") h -= (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      return h > 0 ? h : 0;
    }

    /* How far the glass bar must reach left and right of the nav to touch the viewport edges. */
    function bleed() {
      var r = nav.getBoundingClientRect(), vw = root.clientWidth;
      nav.style.setProperty("--ch-bl", Math.max(0, r.left).toFixed(1) + "px");
      nav.style.setProperty("--ch-br", Math.max(0, vw - r.right).toFixed(1) + "px");
    }

    /* Publish the header height, and hand any height the content lost by shrinking back as bottom padding
       (--ch-comp) so the nav box keeps its size. fullC is the content height of the full-size header. */
    function apply(c) {
      if (!(c > 0)) return;
      if (!scrolled && Date.now() - toggledAt > 420) fullC = c;
      nav.style.setProperty("--ch-comp", Math.max(0, fullC - c).toFixed(2) + "px");
      var hh = Math.round(c + 2 * pad);
      if (hh !== lastHeaderH) { lastHeaderH = hh; root.style.setProperty("--sx-header-h", hh + "px"); }
      bleed();
    }

    /* While shrunk, find out how tall the full-size header would be right now (after a resize, or after another
       script added a button). Done in one go with transitions off, so nothing is painted in between. */
    function remeasure() {
      if (!scrolled) { apply(contentH()); return; }
      root.classList.add("ch-measuring"); root.classList.remove("ch-scrolled");
      var c = contentH();
      root.classList.add("ch-scrolled");
      void nav.offsetHeight;
      root.classList.remove("ch-measuring");
      if (c > 0) fullC = c;
      apply(contentH());
    }
    function remeasureSoon() { clearTimeout(remeasureTimer); remeasureTimer = setTimeout(remeasure, 160); }

    function onScroll() {
      var y = scrollY(), s = scrolled ? y > 8 : y > 24;
      if (s === scrolled) return;
      scrolled = s; toggledAt = Date.now();
      /* Swap sizes and hand the lost height back (--ch-comp) in this one task, with scroll anchoring off while the
         two layouts happen. Otherwise the browser sees a shorter nav for one layout and "corrects" the scroll
         position by that much: the page jumped 50-150px on phones, where the header changes size at once. */
      var anchor = root.style.getPropertyValue("overflow-anchor");
      root.style.setProperty("overflow-anchor", "none");
      root.classList.toggle("ch-scrolled", s);
      apply(contentH());
      void nav.offsetHeight;
      if (anchor) root.style.setProperty("overflow-anchor", anchor); else root.style.removeProperty("overflow-anchor");
      clearTimeout(settleTimer); settleTimer = setTimeout(function () { apply(contentH()); }, 460);
    }

    root.classList.add("ch-on");
    pad = parseFloat(getComputedStyle(nav).paddingTop) || 0;
    fullC = contentH(); apply(fullC);
    onScroll();

    if ("ResizeObserver" in window) {
      new ResizeObserver(function (entries) {
        var e = entries[entries.length - 1], b = e && e.contentBoxSize, c = b ? (b[0] ? b[0].blockSize : b.blockSize) : 0;
        apply(c > 0 ? c : contentH());
      }).observe(nav);
    }
    if ("MutationObserver" in window) {
      new MutationObserver(function (list) {
        for (var i = 0; i < list.length; i++) { var t = list[i].target; if (!(t && t.closest && t.closest(".ch-panel"))) { remeasureSoon(); return; } }
      }).observe(nav, { childList: true, subtree: true });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      bleed();
      var w = root.clientWidth; if (w !== lastW) { lastW = w; remeasureSoon(); }
    });
    window.addEventListener("load", remeasureSoon);
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(remeasureSoon, function () {});
  }, "chrome:header");

  /* The hub brand ("Anders …") always returns to the landing page, from any page or depth. */
  Site.ready(function () {
    Array.prototype.forEach.call(document.querySelectorAll("a.brand"), function (a) {
      if (/anders/i.test(a.textContent || "")) a.setAttribute("href", "/");
    });
  }, "chrome:brand");

  /* ------------------------------------------------------------------------------------------------
     Skip link
     ------------------------------------------------------------------------------------------------ */
  Site.ready(function () {
    if (!feat("skipLink") || !document.body) return;
    var target = document.querySelector("main") || document.querySelector(".split") || document.querySelector(".grid") || document.querySelector(".hero");
    if (!target) return;
    if (!target.id) target.id = "ch-content";
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.setAttribute("data-ch-skip-target", "");
    /* Pages without a <main> get their main landmark here, so screen readers have one to jump to. */
    if (!document.querySelector("main,[role='main']") && !target.hasAttribute("role")) target.setAttribute("role", "main");
    var link = el("a", { class: "ch-skip", href: "#" + target.id, text: "Skip to content" });
    link.addEventListener("click", function (e) {
      e.preventDefault();                       /* no hash in the address bar: AnyPS uses the hash for its own dialog */
      focusQuietly(target);
      try { target.scrollIntoView({ block: "start", behavior: "auto" }); } catch (err) { target.scrollIntoView(true); }
    });
    document.body.insertBefore(link, document.body.firstChild);
  }, "chrome:skip");

  /* ------------------------------------------------------------------------------------------------
     Theme button
     ------------------------------------------------------------------------------------------------ */
  Site.ready(function () {
    if (!feat("themeToggle")) return;
    var tools = Site.tools(); if (!tools) return;
    var btn = el("button", { type: "button", class: "sx-iconbtn ch-theme", style: { order: "10" }, "aria-label": "Light theme", "aria-pressed": "false" },
      svg(ICON.sun, { class: "ch-ico ch-ico--sun" }), svg(ICON.moon, { class: "ch-ico ch-ico--moon" }));
    function sync() {
      var light = Site.theme.get() === "light";
      btn.setAttribute("aria-pressed", String(light));
      btn.title = light ? "Switch to the dark theme" : "Switch to the light theme";
    }
    /* Easter egg: hammer the theme button 20× within 10s to flip the whole site to negative colours.
       Just for fun — it's a persisted toggle; pull off the same spam again to switch it back. */
    try { if (Site.store.get("negative", false) === true) document.documentElement.classList.add("sx-negative"); } catch (e) {}
    var themeTaps = [];
    btn.addEventListener("click", function () {
      switchTheme(function () { Site.theme.toggle(); }); sfx("toggle");
      var now = Date.now(); themeTaps.push(now);
      themeTaps = themeTaps.filter(function (t) { return now - t <= 10000; });
      if (themeTaps.length >= 20) {
        themeTaps = [];
        var on = !document.documentElement.classList.contains("sx-negative");
        document.documentElement.classList.toggle("sx-negative", on);
        try { Site.store.set("negative", on); } catch (e) {}
        try { if (Site.toast) Site.toast(on ? "🙃 Negative colours unlocked — spam the theme button again to undo." : "Colours back to normal.", { type: "ok", ms: 4600 }); } catch (e) {}
        sfx(on ? "success" : "toggle");
      }
    });
    Site.on("pref:theme", sync); sync();
    tools.appendChild(btn);
  }, "chrome:theme");

  /* ------------------------------------------------------------------------------------------------
     Local-time clock (top-right of every page). Shows the visitor's own local time, HH:MM, 12h by
     default with a "24-hour clock" settings toggle (stored as `clock24`, broadcast on "site:clock").
     Updates on the minute (re-aligned after the tab is hidden), never ticks seconds.
     ------------------------------------------------------------------------------------------------ */
  Site.ready(function () {
    if (!feat("clock")) return;
    var tools = Site.tools(); if (!tools) return;
    var clock = el("time", { class: "ch-clock", style: { order: "45" }, "aria-label": "Current local time", "aria-live": "off" });
    function is24() { try { return Site.store.get("clock24", false) === true; } catch (e) { return false; } }
    function fmt(d) {
      try { return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: !is24() }); }
      catch (e) {
        var hh = d.getHours(), mm = ("0" + d.getMinutes()).slice(-2);
        if (is24()) return ("0" + hh).slice(-2) + ":" + mm;
        var ap = hh < 12 ? "AM" : "PM", h = hh % 12 || 12; return h + ":" + mm + " " + ap;
      }
    }
    function tick() {
      var d = new Date();
      clock.textContent = fmt(d);
      try { clock.setAttribute("datetime", d.toISOString()); } catch (e) {}
      try { clock.title = d.toLocaleDateString([], { weekday: "long", year: "numeric", month: "long", day: "numeric" }); } catch (e) {}
    }
    var toMin = 0, every = 0;
    function schedule() {
      clearTimeout(toMin); clearInterval(every);
      tick();
      toMin = setTimeout(function () { tick(); every = setInterval(tick, 60000); }, 60000 - (Date.now() % 60000) + 20);
    }
    /* After the tab was hidden (sleep, background) the minute may have rolled over many times — resync on return. */
    document.addEventListener("visibilitychange", function () { if (!document.hidden) schedule(); });
    Site.on("site:clock", schedule);     /* the 24h toggle re-renders the format at once */
    schedule();
    tools.appendChild(clock);
  }, "chrome:clock");

  /* ------------------------------------------------------------------------------------------------
     "More" button: the quieter header tools (theme, soundscape, clock) live in one small panel, so the bar stays
     short on every page. On phones Discord and Twitch move in there too. The buttons themselves are untouched:
     they are only re-homed, so whatever file made them keeps working with them.
     ------------------------------------------------------------------------------------------------ */
  Site.ready(function () {
    if (!feat("moreMenu") || !nav) return;
    var tools = Site.tools(); if (!tools) return;
    var panel = el("div", { class: "ch-more__panel", id: "ch-more-panel", hidden: true });
    var btn = el("button", { type: "button", class: "sx-iconbtn ch-more__btn", "aria-label": "More options", title: "More options", "aria-expanded": "false", "aria-controls": "ch-more-panel" },
      svg('<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>'));
    var box = el("div", { class: "ch-more", style: { order: "60" } }, btn, panel);
    var ROWS = [[".ch-theme", "Light or dark"], [".au-btn", "Sound"], [".ch-clock", "Time"]], phone = window.matchMedia("(max-width:760px)");
    function open(on, focus) {
      panel.hidden = !on; btn.setAttribute("aria-expanded", String(on)); if (focus) btn.focus();
    }
    function row(node, label) {
      var r = el("div", { class: "ch-more__row" }, el("span", { class: "ch-more__label", "aria-hidden": "true", text: label }), node);
      r.addEventListener("click", function (e) { if (!node.contains(e.target) && node.matches("button,a")) node.click(); });
      return r;
    }
    function collect() {
      ROWS.forEach(function (x) { var n = tools.querySelector(":scope > " + x[0]); if (n) panel.appendChild(row(n, x[1])); });
      var gear = nav.querySelector(".ch-menu__gear"), left = nav.querySelector(".ch-menu__box");
      if (gear && left) {
        var gr = gear.closest(".ch-more__row");
        if (phone.matches && !gr) panel.insertBefore(row(gear, "Settings"), panel.firstChild);
        else if (!phone.matches && gr) { left.appendChild(gear); gr.remove(); }
      }
      var soc = nav.querySelector(".socials"); if (!soc) return;
      [["discord", "Discord"], ["twitch", "Twitch"]].forEach(function (x) {
        var n = nav.querySelector(".social." + x[0]); if (!n) return;
        var r = n.closest(".ch-more__row");
        if (phone.matches && !r) panel.appendChild(row(n, x[1]));
        else if (!phone.matches && r) { soc.appendChild(n); r.remove(); }
      });
    }
    btn.addEventListener("click", function () { open(panel.hidden); sfx("tap"); });
    document.addEventListener("pointerdown", function (e) { if (!panel.hidden && !box.contains(e.target)) open(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) open(false, true); });
    tools.appendChild(box); root.classList.add("ch-has-more"); collect();
    if (window.MutationObserver) new MutationObserver(collect).observe(tools, { childList: true });
    window.addEventListener("load", collect);
    if (phone.addEventListener) phone.addEventListener("change", collect);
  }, "chrome:more");

  /* ------------------------------------------------------------------------------------------------
     Settings panel
     ------------------------------------------------------------------------------------------------ */
  Site.ready(function () {
    if (!feat("settingsPanel")) return;

    Site.settings.register({
      id: "theme", label: "Theme", type: "choice", pref: "theme", order: 10,
      choices: [{ value: "dark", label: "Dark" }, { value: "light", label: "Light" }, { value: "auto", label: "Match Device" }, { value: "sun", label: "Follow the Sun" }],
      hint: function () { return Site.store.get("themeSun", false) === true ? "Light from sunrise to sunset where you are, dark at night." : ""; },
      get: function () { return Site.store.get("themeSun", false) === true ? "sun" : Site.pref("theme"); },
      set: function (v) { switchTheme(function () { Site.setPref("theme", v); }); }
    });
    /* Stored as motion "off" (reduced) or "auto" (follow the device). When the device itself asks for less motion
       the switch shows on and cannot be turned off here, because "auto" would reduce motion anyway. */
    function motionForcedByDevice() { return Site.reducedMotion && Site.pref("motion") !== "off"; }
    Site.settings.register({
      id: "motion", label: "Reduce Motion", type: "toggle", pref: "motion", order: 20,
      hint: function () { return motionForcedByDevice() ? "On, because your device asks for less motion." : "Turns off animations and moving effects."; },
      get: function () { return Site.reducedMotion; },
      set: function (v) { Site.setPref("motion", v ? "off" : "auto"); },
      disabled: motionForcedByDevice
    });

    /* 24-hour clock for the header time display. Stored as `clock24`; flipping it re-renders the clock at once. */
    Site.settings.register({
      id: "clock24", label: "24-hour clock", type: "toggle", order: 25,
      hint: function () { return "Show the header clock as 14:30 instead of 2:30 PM."; },
      get: function () { try { return Site.store.get("clock24", false) === true; } catch (e) { return false; } },
      set: function (v) { try { Site.store.set("clock24", !!v); } catch (e) {} try { Site.emit("site:clock", !!v); } catch (e) {} }
    });

    /* The settings themselves now render inside the radial menu (see "chrome:menu"); this block only
       registers the rows every page needs. Other files (a11y, audio, seasons) register their own. */
  }, "chrome:settings");

  /* ------------------------------------------------------------------------------------------------
     Back to top
     ------------------------------------------------------------------------------------------------ */
  Site.ready(function () {
    if (!feat("backToTop") || !document.body) return;
    var shown = false, raf = 0, host = null;
    var btn = el("button", { type: "button", class: "ch-top", "aria-label": "Back to top" }, svg(ICON.up));

    /* True while a link, button or field sits under the button, so it never covers something people need to press
       (a form's submit button, a "show password" eye, a drop-down). Cards and full-width rows do not count: there
       is plenty of them left to press beside the button. */
    var CONTROL = "a[href],button,input,select,textarea,summary,label,[role='button']";
    function inTheWay() {
      if (!document.elementsFromPoint || document.activeElement === btn) return false;
      var cs = getComputedStyle(btn), w = btn.offsetWidth, h = btn.offsetHeight;
      var x0 = root.clientWidth - (parseFloat(cs.right) || 0) - w, y0 = window.innerHeight - (parseFloat(cs.bottom) || 0) - h;
      var pts = [[.5, .5], [.12, .15], [.12, .85], [.5, .08], [.5, .92]];
      for (var i = 0; i < pts.length; i++) {
        var stack = document.elementsFromPoint(x0 + w * pts[i][0], y0 + h * pts[i][1]);
        for (var j = 0; j < stack.length; j++) {
          var n = stack[j]; if (n === btn || btn.contains(n)) continue;
          var c = n.closest ? n.closest(CONTROL) : null;
          if (c) { var r = c.getBoundingClientRect(); if (r.height <= 96 && (r.width < root.clientWidth * .75 || c.closest("form"))) return true; }
          break;                                                   /* only what is directly underneath counts */
        }
      }
      return false;
    }

    function update() {
      raf = 0;
      var y = scrollY(), on = y > 600 && !inTheWay();
      if (on !== shown) { shown = on; btn.classList.toggle("is-on", on); }
      if (on) btn.style.setProperty("--ch-p", Math.min(1, y / Math.max(1, root.scrollHeight - window.innerHeight)).toFixed(3));
    }
    function onScroll() { if (!raf && !document.hidden) raf = requestAnimationFrame(update); }

    /* Toasts live at the bottom centre. On narrow screens they can reach the corner, so step up above them. */
    function lift() {
      var up = 0;
      if (host && host.childElementCount) {
        var t = host.getBoundingClientRect(), cs = getComputedStyle(btn);
        var left = root.clientWidth - (parseFloat(cs.right) || 0) - btn.offsetWidth;
        if (t.width > 0 && t.right > left - 10) up = Math.max(0, window.innerHeight - t.top + 10);
      }
      if (up) btn.style.setProperty("--ch-lift", Math.round(up) + "px"); else btn.style.removeProperty("--ch-lift");
    }
    function watchToasts() {
      var h = document.getElementById("sx-toasts"); if (!h || h === host) return;
      host = h; new MutationObserver(lift).observe(host, { childList: true }); lift();
    }

    btn.addEventListener("click", function () {
      sfx("nav");
      try { window.scrollTo({ top: 0, behavior: Site.reducedMotion ? "auto" : "smooth" }); } catch (e) { window.scrollTo(0, 0); }
      focusQuietly(nav && nav.querySelector("a[href],button"));     /* keyboard focus goes back to the top with the page */
    });
    document.body.appendChild(btn);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { onScroll(); lift(); });
    document.addEventListener("click", onScroll);                   /* a drop-down may have opened under the button */
    document.addEventListener("focusin", onScroll);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) onScroll(); });
    if ("MutationObserver" in window) { new MutationObserver(watchToasts).observe(document.body, { childList: true }); watchToasts(); }
    update();
  }, "chrome:top");

  /* ====================================================================================================
   * Scroll progress bar (idea #6) — a thin accent line at the very top that fills as you scroll.
   * ==================================================================================================== */
  Site.ready(function () {
    if (!feat("scrollProgress") || !document.body) return;
    var bar = el("div", { class: "ch-progress", "aria-hidden": "true" }, el("i"));
    document.body.appendChild(bar);
    var fill = bar.firstChild, raf = 0;
    function paint() {
      raf = 0;
      var d = document.documentElement, max = (d.scrollHeight - window.innerHeight);
      var p = max > 0 ? Math.min(1, Math.max(0, scrollY() / max)) : 0;
      fill.style.transform = "scaleX(" + p.toFixed(4) + ")";
      bar.classList.toggle("ch-progress--on", max > 40);
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(paint); }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    paint();
  }, "chrome:progress");

  /* ====================================================================================================
   * Share button (idea #70) — a tool-rail icon that uses the native share sheet, or copies the link.
   * ==================================================================================================== */
  Site.ready(function () {
    if (!feat("shareButton")) return;
    if (feat("navMenu")) return;   /* when the radial menu exists, Share lives inside it (tucked out of the header) */
    var tools = Site.tools(); if (!tools) return;
    var btn = el("button", { type: "button", class: "sx-iconbtn ch-share", style: { order: "5" }, "aria-label": "Share this page", title: "Share this page" }, svg(ICON.share));
    btn.addEventListener("click", function () {
      sfx("nav");
      var url = location.href, title = document.title || "Anders";
      if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
      if (Site.copy) Site.copy(url, "Link copied to clipboard");
    });
    tools.appendChild(btn);
  }, "chrome:share");

  /* ====================================================================================================
   * Site admin badge — a small pill at the bottom of every page while an admin session from /control/ is live.
   * It is drawn only after the server confirms the session. Green: password and authenticator. Amber: password only.
   * ==================================================================================================== */
  Site.ready(function () {
    if (Site.page === "control" || !Site.admin || !Site.admin.get()) return;
    var pill = null;
    function draw(info) {
      if (pill) { pill.remove(); pill = null; }
      if (!info) return;
      pill = el("a", { class: "ch-admin", href: "/a7f3k9q2/", "data-level": info.twofa ? "full" : "pass", title: "Open the control panel",
        "aria-label": "You are signed in as site admin" + (info.twofa ? ", verified with password and authenticator" : ", password only") + ". Open the control panel." },
        el("i", { "aria-hidden": "true" }), el("span", { text: "Site Admin" }), el("b", { text: "Live" }));
      document.body.appendChild(pill);
    }
    Site.admin.check().then(function (r) { if (r && r.ok) draw(r); });
    Site.on("admin", function (a) { if (!a) draw(null); });
  }, "chrome:admin");

  /* ====================================================================================================
   * Navigation menu — a list button at the left end of the header on every page, with the main pages.
   * The private pages are deliberately not listed, and the résumé is left out at the owner's request (the footer's hire link leads there). features.navMenu = false removes it.
   * ==================================================================================================== */
  var PAGES = [
    ["hub", "/", "Home", "Back to the hub", "about"], ["anyps", "/anyps/", "AnyPS", "The PlayStation launcher", "projects"], ["anderscraft", "/anderscraft/", "AndersCraft", "Private WoW server", "projects"],
    ["andersmod", "/andersmod/", "AndersMod Studio", "Live modding, single-player", "projects"],
    ["ramses", "/ramses/", "Ramses", "Your own AI assistant", "projects"],
    ["restorations", "/restorations/", "Restorations", "Dead games, playable again", "projects"],
    ["webstudio", "/webstudio/", "DMA Web Studio", "Edit your site, no code", "projects"],
    ["games", "/games/", "Wiki-Chip Dex", "Rate & review games", "games"], ["forum", "/games/forum/", "Forums", "Talk games & projects", "games"],
    ["links", "/links/", "Links I Like", "Sites I actually use", "about"], ["stream", "/stream/", "Stream", "Watch me live", "community"],
    ["discord", "/discord/", "Discord", "Join the community", "community"], ["arcade", "/arcade/", "Arcade", "Little browser games", "games"],
    ["projects", "/projects/", "Project Library", "Everything I build", "projects"], ["uses", "/uses/", "Uses", "My gear & setup", "about"], ["changelog", "/changelog/", "What's New", "Latest updates", "about"],
    ["support", "/support/", "Support", "Keep the projects online", "you"], ["account", "/account/", "Account", "Your DMA Account", "you"],
    ["guide", "/guide/", "How-To Guide", "Build it all yourself, no AI", "projects"],
    ["explore", "/explore/", "Explore", "A tour of everything here", "about"]
  ];
  /* Categories, in display order — used by the menu's "Grouped" ordering (see chrome:menu). */
  var CATS = [["projects", "Projects"], ["games", "Games"], ["community", "Community"], ["about", "Around the site"], ["you", "You"]];
  var CAT_LABEL = {}; CATS.forEach(function (c) { CAT_LABEL[c[0]] = c[1]; });
  function catRank(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i][0] === id) return i; return CATS.length; }
  /* A radial "wheel" of the site's pages. The header button opens a centered overlay; the pages fan out from
     the middle on a ring, each an ordinary link (click or Enter to visit). Animated, colour-accented, and
     drivable by mouse, keyboard (Tab, or arrows to step around the ring) or a controller. The dim backdrop,
     Esc, or the centre button close it. Reduced motion keeps it, just without the fly-out. */
  var RAD_ACCENTS = ["#cd4257", "#3d8bff", "#ff7a1f", "#36d39a", "#c77dff", "#1ec5b3", "#f0c23a", "#ff6076", "#8c5aff", "#2fbf71"];
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  Site.ready(function () {
    if (!feat("navMenu") || !nav) return;
    var here = Site.page, open = false, closing = 0;
    var path = location.pathname.replace(/index\.html$/, "");
    var exact = PAGES.some(function (p) { return p[1] === path; });
    var mode = Site.store.get("menu.layout", "float");   /* "float" (zero-g constellation) or "neat" (static grid) */
    if (mode !== "neat") mode = "float";

    var btn = el("button", { type: "button", class: "sx-iconbtn ch-menu", "aria-label": "Site menu", "aria-haspopup": "true", "aria-expanded": "false", "aria-controls": "ch-radial", title: "Site menu" },
      svg('<circle cx="12" cy="12" r="2.1"/><circle cx="12" cy="4.4" r="1.5"/><circle cx="19.6" cy="12" r="1.5"/><circle cx="12" cy="19.6" r="1.5"/><circle cx="4.4" cy="12" r="1.5"/>', { fill: "currentColor", stroke: "none" }));
    var box = el("div", { class: "ch-menu__box" }, btn);
    nav.insertBefore(box, nav.firstChild);
    /* a dedicated Settings gear sitting to the right of the menu button, visible on every page (including the
       landing page) — it opens the radial straight to the Settings view. The in-overlay toggle still works too. */
    var gearBtn = null;
    if (feat("settingsPanel")) {
      gearBtn = el("button", { type: "button", class: "sx-iconbtn ch-menu__gear", "aria-label": "Site settings", title: "Settings" }, svg(ICON.gear));
      gearBtn.addEventListener("click", function () {
        pendingView = "settings";
        if (open) { showView("settings"); setTimeout(function () { try { focusQuietly(settings.box.querySelector("[data-ch-key]:not([aria-disabled='true'])") || setClose); } catch (e) {} }, 20); }
        else { set(true); sfx("open"); }
      });
      box.appendChild(gearBtn);
    }

    /* overlay lives on <body> so position:fixed centres on the viewport, not a transformed ancestor */
    var wheel = el("div", { class: "ch-rad__wheel", role: "menu", "aria-label": "Site pages" });
    var center = el("button", { type: "button", class: "ch-rad__center", "aria-label": "Close menu", title: "Close" },
      svg('<path d="M6 6l12 12M18 6 6 18"/>'));
    wheel.appendChild(center);
    var N = PAGES.length, nodes = [], SLOTS = [], pinBtns = [];
    /* how the pages are ordered: "pick" (hand-picked, the default), "group" (by category),
       "az" (A–Z), or "custom" (your pinned pages first). Remembered per browser. */
    var ORDERS = { pick: 1, group: 1, az: 1, custom: 1 };
    var order = Site.store.get("menu.order", "pick"); if (!ORDERS[order]) order = "pick";
    var orderBtns = null;
    var pins = Site.store.get("menu.pins", []); if (!Array.isArray(pins)) pins = [];
    pins = pins.filter(function (id) { return PAGES.some(function (p) { return p[0] === id; }); });
    var PIN_ICO = '<path d="M9.5 2.5h5l-.6 4.2 2.6 2.4v2.4h-4.1V18l-1.4 3-1.4-3v-4.1H4V11.5l2.6-2.4z"/>';
    /* Precompute the ring slots (two loose rings so wide cards never crowd: 7 outer, the rest tucked inside).
       Each card gets its accent + opacity delay at build; its float POSITION comes from a slot, reassigned —
       and shuffled — every time the menu opens, so the floaty constellation lands in a fresh order each time. */
    PAGES.forEach(function (p, i) {
      var cur = exact ? p[1] === path : p[0] === here;
      var OUT = 7, inner = i >= OUT, cnt = inner ? (N - OUT) : OUT, k = inner ? i - OUT : i;
      var ang = -Math.PI / 2 + (k / cnt) * Math.PI * 2 + (inner ? Math.PI / (N - OUT) : 0);
      var rad = inner ? 0.6 : 1;
      SLOTS.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad, depth: 10 + ((i * 37) % 21), rot: Math.sin(i * 1.7) * 4 });
      var card = el("a", { href: p[1], class: "ch-rad__card" + (cur ? " is-current" : ""), role: "menuitem",
        "aria-current": cur ? "page" : null,
        style: { "--d": (i * 42) + "ms", "--ac": RAD_ACCENTS[i % RAD_ACCENTS.length] } },
        el("span", { class: "ch-rad__float" },
          el("span", { class: "ch-rad__in" },
            el("span", { class: "ch-rad__dot", "aria-hidden": "true" }),
            el("span", { class: "ch-rad__txt" },
              el("span", { class: "ch-rad__t", text: p[2] }),
              el("span", { class: "ch-rad__s", text: p[3] || "" })),
            el("span", { class: "ch-rad__glare", "aria-hidden": "true" }))));
      /* a pin toggle, shown only in the "Custom" order — pins the page to the front of the menu */
      var isPinned = pins.indexOf(p[0]) >= 0;
      var pin = el("span", { class: "ch-rad__pin" + (isPinned ? " is-pinned" : ""), role: "button", tabindex: "-1",
        "aria-label": (isPinned ? "Unpin " : "Pin ") + p[2], "aria-pressed": String(isPinned), title: isPinned ? "Unpin" : "Pin to front" },
        svg(PIN_ICO, { fill: "currentColor", stroke: "none" }));
      pin.__pid = p[0];
      function togglePin(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        var at = pins.indexOf(p[0]), now;
        if (at >= 0) { pins.splice(at, 1); now = false; } else { pins.push(p[0]); now = true; }
        try { Site.store.set("menu.pins", pins); } catch (x) {}
        pin.classList.toggle("is-pinned", now);
        pin.setAttribute("aria-pressed", String(now));
        pin.setAttribute("aria-label", (now ? "Unpin " : "Pin ") + p[2]);
        pin.title = now ? "Unpin" : "Pin to front";
        sfx("tap"); applyOrder(true);
      }
      pin.addEventListener("click", togglePin);
      pin.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") togglePin(e); });
      card.querySelector(".ch-rad__in").appendChild(pin);
      pinBtns.push(pin);
      /* per-card 3D tilt + glare follow (mouse only) — the AnyPS-card feel */
      var inEl = card.querySelector(".ch-rad__in");
      function tilt(e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        if (mode !== "float" || Site.reducedMotion) return;
        var r = inEl.getBoundingClientRect(); if (r.width < 8) return;
        var gx = clamp((e.clientX - r.left) / r.width, 0, 1), gy = clamp((e.clientY - r.top) / r.height, 0, 1);
        inEl.style.setProperty("--tx", ((gx - 0.5) * 11).toFixed(2) + "deg");
        inEl.style.setProperty("--ty", (-(gy - 0.5) * 9).toFixed(2) + "deg");
        inEl.style.setProperty("--gx", (gx * 100).toFixed(1) + "%");
        inEl.style.setProperty("--gy", (gy * 100).toFixed(1) + "%");
      }
      function untilt() { ["--tx", "--ty"].forEach(function (k) { inEl.style.removeProperty(k); }); }
      card.addEventListener("pointermove", tilt, { passive: true });
      card.addEventListener("pointerleave", untilt);
      card.addEventListener("pointercancel", untilt);
      wheel.appendChild(card); nodes.push(card);
    });
    /* ---- page ordering: pick / group / az / custom ---- */
    /* category labels that head each group in the "Grouped" order (shown in the neat grid + on mobile) */
    var headers = {};
    CATS.forEach(function (c) {
      var h = el("div", { class: "ch-rad__ghead", "data-cat": c[0], "aria-hidden": "true" }, el("span", { text: c[1] }));
      headers[c[0]] = h; wheel.appendChild(h);
    });
    var visualOrder = nodes.slice();
    function pageSeq() {
      var idx = []; for (var i = 0; i < N; i++) idx.push(i);
      if (order === "az") idx.sort(function (a, b) { var A = PAGES[a][2].toLowerCase(), B = PAGES[b][2].toLowerCase(); return A < B ? -1 : A > B ? 1 : 0; });
      else if (order === "group") idx.sort(function (a, b) { var r = catRank(PAGES[a][4]) - catRank(PAGES[b][4]); return r !== 0 ? r : a - b; });
      else if (order === "custom") idx.sort(function (a, b) {
        var pa = pins.indexOf(PAGES[a][0]), pb = pins.indexOf(PAGES[b][0]);
        var ia = pa < 0 ? 999 : pa, ib = pb < 0 ? 999 : pb;
        return ia !== ib ? ia - ib : a - b;
      });
      /* Home is always the first item in the menu, whatever the order */
      var hpos = -1; for (var j = 0; j < idx.length; j++) { if (PAGES[idx[j]][0] === "hub") { hpos = j; break; } }
      if (hpos > 0) { idx.unshift(idx.splice(hpos, 1)[0]); }
      return idx;
    }
    /* Place each card on a ring slot following the current page order. shuffle only applies in "pick" mode,
       so grouped / A–Z / custom stay legible around the ring; each card gets a fresh idle-float timing too. */
    function layoutFloat(shuffle) {
      var seq = pageSeq(), slotIdx = SLOTS.map(function (_, i) { return i; });
      if (shuffle && order === "pick") { for (var a = slotIdx.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)), t = slotIdx[a]; slotIdx[a] = slotIdx[b]; slotIdx[b] = t; } }
      seq.forEach(function (pi, k) {
        var card = nodes[pi], s = SLOTS[slotIdx[k]];
        card.style.setProperty("--x", s.x.toFixed(3));
        card.style.setProperty("--y", s.y.toFixed(3));
        card.style.setProperty("--dp", s.depth + "px");
        card.style.setProperty("--rot", s.rot.toFixed(2) + "deg");
        card.style.setProperty("--fdur", (6 + Math.random() * 3.4).toFixed(2) + "s");
        card.style.setProperty("--fd", (Math.random() * 2.4).toFixed(2) + "s");
      });
    }
    /* Reflow the cards (and the group headers) for the current order, and remember the choice. */
    function applyOrder(persist) {
      if (overlay) overlay.setAttribute("data-order", order);
      if (orderBtns) orderBtns.forEach(function (b) { var on = b.getAttribute("data-o") === order; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); });
      var seq = pageSeq(), lastCat = null;
      visualOrder = seq.map(function (pi) { return nodes[pi]; });
      seq.forEach(function (pi, k) {
        var ord = (k + 1) * 10;
        nodes[pi].style.order = String(ord);
        /* group headers precede each category's first card; Home sits bare on top, so it gets no header */
        if (order === "group" && PAGES[pi][0] !== "hub") { var cat = PAGES[pi][4]; if (cat !== lastCat) { if (headers[cat]) headers[cat].style.order = String(ord - 5); lastCat = cat; } }
      });
      if (mode === "float") layoutFloat(false);
      if (persist) { try { Site.store.set("menu.order", order); } catch (x) {} }
    }
    var scrim = el("div", { class: "ch-rad__scrim" });
    var overlay = el("div", { class: "ch-radial", id: "ch-radial", hidden: true }, scrim, wheel);
    (document.body || document.documentElement).appendChild(overlay);

    /* global parallax: the whole constellation leans toward the cursor */
    var mqFine = window.matchMedia ? matchMedia("(pointer:fine)") : { matches: true }, rafP = 0;
    overlay.addEventListener("pointermove", function (e) {
      if (!open || mode !== "float" || !mqFine.matches || Site.reducedMotion) return;
      var px = clamp(e.clientX / (window.innerWidth || 1) - 0.5, -0.5, 0.5);
      var py = clamp(e.clientY / (window.innerHeight || 1) - 0.5, -0.5, 0.5);
      if (rafP) return;
      rafP = requestAnimationFrame(function () {
        rafP = 0; wheel.style.setProperty("--px", px.toFixed(3)); wheel.style.setProperty("--py", py.toFixed(3));
      });
    }, { passive: true });
    overlay.addEventListener("pointerleave", function () { wheel.style.setProperty("--px", 0); wheel.style.setProperty("--py", 0); });

    /* layout toggle: let people swap the floaty constellation for a neat static grid (remembered per browser) */
    var floatIco = svg('<circle cx="6" cy="7" r="2.3"/><circle cx="17" cy="6" r="1.8"/><circle cx="12" cy="15" r="2.1"/><circle cx="18.5" cy="16" r="1.5"/>', { fill: "currentColor", stroke: "none" });
    var neatIco = svg('<rect x="3.5" y="4" width="7" height="7" rx="1.4"/><rect x="13.5" y="4" width="7" height="7" rx="1.4"/><rect x="3.5" y="13" width="7" height="7" rx="1.4"/><rect x="13.5" y="13" width="7" height="7" rx="1.4"/>', { fill: "none", stroke: "currentColor" });
    var bFloat = el("button", { type: "button", class: "ch-rad__segb", "data-m": "float", title: "Floaty layout" }, floatIco, el("span", { text: "Floaty" }));
    var bNeat = el("button", { type: "button", class: "ch-rad__segb", "data-m": "neat", title: "Neat grid" }, neatIco, el("span", { text: "Neat" }));
    var seg = el("div", { class: "ch-rad__seg", role: "group", "aria-label": "Menu layout" }, bFloat, bNeat);
    var segBtns = [bFloat, bNeat];
    function applyMode(m, save) {
      mode = (m === "neat") ? "neat" : "float";
      overlay.setAttribute("data-layout", mode);
      segBtns.forEach(function (b) {
        var on = b.getAttribute("data-m") === mode;
        b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on));
      });
      if (mode !== "float") { wheel.style.setProperty("--px", 0); wheel.style.setProperty("--py", 0); }
      else layoutFloat(false);                                      /* make sure float positions exist when swapping in */
      if (save) { try { Site.store.set("menu.layout", mode); } catch (e) {} }
    }
    segBtns.forEach(function (b) { b.addEventListener("click", function () { applyMode(b.getAttribute("data-m"), true); sfx("tap"); }); });

    /* order control: how the pages are sorted — hand-picked, grouped by category, A–Z, or your pinned ones first */
    var orderDefs = [["pick", "Picks", "The hand-picked order"], ["group", "Grouped", "Grouped by category"], ["az", "A–Z", "Alphabetical"], ["custom", "Custom", "Your pinned pages first"]];
    orderBtns = orderDefs.map(function (d) { return el("button", { type: "button", class: "ch-rad__segb", "data-o": d[0], title: d[2] }, el("span", { text: d[1] })); });
    var orderSeg = el("div", { class: "ch-rad__seg ch-rad__seg--order", role: "group", "aria-label": "Page order" });
    orderBtns.forEach(function (b) { orderSeg.appendChild(b); b.addEventListener("click", function () { order = b.getAttribute("data-o"); applyOrder(true); sfx("tap"); }); });

    /* the bar sits UNDER the page wheel: the order + layout toggles, plus (below) a Settings button */
    var bar = el("div", { class: "ch-rad__bar" }, orderSeg, seg);
    overlay.appendChild(bar);
    applyMode(mode, false);
    applyOrder(false);

    /* Share lives here now (tucked out of the crowded header). Native share sheet, or copy the link. */
    if (feat("shareButton")) {
      var shareBtn = el("button", { type: "button", class: "ch-rad__settingsbtn ch-rad__sharebtn" }, svg(ICON.share), el("span", { text: "Share page" }));
      shareBtn.addEventListener("click", function () {
        sfx("nav");
        var url = location.href, title = document.title || "Anders";
        if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
        if (Site.copy) Site.copy(url, "Link copied to clipboard");
      });
      bar.appendChild(shareBtn);
    }

    /* ---- page settings, reached by a Settings button sitting under the radial navigation menu ---- */
    var hasSettings = feat("settingsPanel"), settings = null, settingsDrawn = false, view = "pages", pendingView = "pages";
    var vToggle = null, vIco = null, vLabel = null, setClose = null;
    if (hasSettings) {
      settings = makeSettingsRows();
      setClose = el("button", { type: "button", class: "ch-panel__x", "aria-label": "Close settings" }, svg(ICON.close));
      setClose.addEventListener("click", function () { set(false); sfx("close"); try { btn.focus(); } catch (e) {} });
      var setPanel = el("div", { class: "ch-panel ch-panel--rad", role: "group", "aria-label": "Settings" },
        el("div", { class: "ch-panel__head" }, el("h2", { class: "ch-panel__title", text: "Settings" }), setClose),
        settings.box);
      var setView = el("div", { class: "ch-rad__settings" }, setPanel);
      overlay.appendChild(setView);
      /* keys that drive a slider stay inside the panel (pages have their own arrow shortcuts) */
      setPanel.addEventListener("keydown", function (e) { if (/^(Arrow|Home$|End$|Page)/.test(e.key)) e.stopPropagation(); });

      /* a single Settings button beneath the wheel; it flips to "Pages" while settings are open */
      var GEAR_ICO = svg(ICON.gear), PAGES_ICO = svg('<circle cx="12" cy="4.4" r="1.5"/><circle cx="19.6" cy="12" r="1.5"/><circle cx="12" cy="19.6" r="1.5"/><circle cx="4.4" cy="12" r="1.5"/><circle cx="12" cy="12" r="2.1"/>', { fill: "currentColor", stroke: "none" });
      vIco = el("span", { class: "ch-rad__vico" }, GEAR_ICO); vLabel = el("span", { text: "Settings" });
      vToggle = el("button", { type: "button", class: "ch-rad__settingsbtn", "aria-pressed": "false" }, vIco, vLabel);
      vToggle.addEventListener("click", function () {
        var toSettings = view !== "settings";
        showView(toSettings ? "settings" : "pages"); sfx("tap");
        setTimeout(function () {
          try {
            if (toSettings) focusQuietly(settings.box.querySelector("[data-ch-key]:not([aria-disabled='true'])") || setClose);
            else (wheel.querySelector(".is-current") || nodes[0] || center).focus();
          } catch (e) {}
        }, 20);
      });
      bar.appendChild(vToggle);

      Site.on("settings:changed", function () { settingsDrawn = false; if (view === "settings" && open) { settings.draw(); settingsDrawn = true; } });
      function resync() { if (view === "settings" && open) settings.syncAll(); }
      Site.on("pref", resync); Site.on("pref:theme", resync); Site.on("pref:motion", resync);
    }

    function showView(v) {
      view = (v === "settings" && hasSettings) ? "settings" : "pages";
      overlay.setAttribute("data-view", view);
      if (vToggle) {
        var onSet = view === "settings";
        vToggle.setAttribute("aria-pressed", String(onSet));
        vToggle.classList.toggle("is-on", onSet);
        vLabel.textContent = onSet ? "Pages" : "Settings";
        vIco.replaceChildren(onSet ? PAGES_ICO : GEAR_ICO);
        vToggle.title = onSet ? "Back to the pages" : "Site settings";
      }
      if (view === "settings" && settings) {
        if (!settingsDrawn) { settings.draw(); settingsDrawn = true; } else settings.syncAll();
        Site.emit("ui:settings-shown");                                 /* play.js awards the "Tinkerer" trophy on this */
      }
    }
    showView("pages");

    function focusables() {
      if (view === "settings" && hasSettings) {
        var rows = Array.prototype.slice.call(settings.box.querySelectorAll("[data-ch-key]:not([aria-disabled='true'])"));
        return rows.concat([setClose, vToggle]);
      }
      return [center].concat(nodes).concat(segBtns).concat(vToggle ? [vToggle] : []);
    }
    function set(on) {
      if (on === open) return;
      open = on; btn.setAttribute("aria-expanded", String(on));
      document.documentElement.classList.toggle("ch-radial-open", on);
      if (closing) { clearTimeout(closing); closing = 0; }
      if (on) {
        if (mode === "float" && !Site.reducedMotion) layoutFloat(true);   /* fresh random arrangement each open */
        showView(pendingView); pendingView = "pages";
        overlay.hidden = false;
        /* next frame so the fly-out transition runs from the collapsed state */
        requestAnimationFrame(function () { requestAnimationFrame(function () { overlay.classList.add("is-open"); }); });
        setTimeout(function () {
          try {
            if (view === "settings" && settings) focusQuietly(settings.box.querySelector("[data-ch-key]:not([aria-disabled='true'])") || setClose);
            else (wheel.querySelector(".is-current") || nodes[0] || center).focus();
          } catch (e) {}
        }, 40);
      } else {
        overlay.classList.remove("is-open");
        var ms = Site.reducedMotion ? 0 : 320;
        closing = setTimeout(function () { overlay.hidden = true; closing = 0; }, ms);
      }
    }
    btn.addEventListener("click", function () { set(!open); sfx(open ? "open" : "close"); });
    center.addEventListener("click", function () { set(false); sfx("close"); try { btn.focus(); } catch (e) {} });
    scrim.addEventListener("click", function () { set(false); sfx("close"); try { btn.focus(); } catch (e) {} });
    Site.on("ui:escape", function () { if (open) { set(false); try { btn.focus(); } catch (e) {} } });
    /* the controller's Start button, or any ui:settings emitter, opens the menu straight to Settings */
    Site.on("ui:settings", function () {
      if (!hasSettings) return;
      pendingView = "settings";
      if (open) { showView("settings"); setTimeout(function () { focusQuietly(settings.box.querySelector("[data-ch-key]:not([aria-disabled='true'])") || setClose); }, 20); }
      else { set(true); sfx("open"); }
    });

    overlay.addEventListener("keydown", function (e) {
      if (!open) return;
      if (e.key === "Escape") { set(false); sfx("close"); try { btn.focus(); } catch (x) {} return; }
      /* arrows / step keys move focus around the ring (pages view only) */
      var step = 0;
      if (view === "pages" && (e.key === "ArrowRight" || e.key === "ArrowDown")) step = 1;
      else if (view === "pages" && (e.key === "ArrowLeft" || e.key === "ArrowUp")) step = -1;
      if (step && visualOrder.length) {
        e.preventDefault();
        var cur = visualOrder.indexOf(document.activeElement);
        if (cur < 0) cur = step > 0 ? -1 : 0;
        var next = (cur + step + visualOrder.length) % visualOrder.length;
        try { visualOrder[next].focus(); sfx("hover"); } catch (x) {}
        return;
      }
      if (e.key === "Tab") {   /* keep focus inside the wheel */
        var f = focusables(), first = f[0], last = f[f.length - 1], act = document.activeElement;
        if (e.shiftKey && act === first) { e.preventDefault(); try { last.focus(); } catch (x) {} }
        else if (!e.shiftKey && act === last) { e.preventDefault(); try { first.focus(); } catch (x) {} }
      }
    });
  }, "chrome:menu");

  /* ====================================================================================================
   * Site search — a small command palette. A header button or the "/" key opens it; type to jump to any
   * page, or hit the Wiki-Chip Dex action to search the games there. Keyboard-first (arrows + Enter).
   * ==================================================================================================== */
  Site.ready(function () {
    if (!feat("search") || !nav) return;
    var dlg = null, input = null, listEl = null, results = [], sel = 0;
    /* opted-in member profiles, looked up live from Wiki-Chip Dex as you type (searchable=true only) */
    var memberHits = [], memberQ = null, mTimer = 0, mSeq = 0;
    var SB = Site.sb || {};

    function lookupMembers(q) {
      q = (q || "").trim();
      if (q.length < 2) { if (memberHits.length || memberQ) { memberHits = []; memberQ = ""; draw(); } return; }
      if (q.toLowerCase() === (memberQ || "")) return;          /* already have these */
      clearTimeout(mTimer);
      mTimer = setTimeout(function () { fetchMembers(q); }, 220);
    }
    function fetchMembers(q) {
      if (!SB.url || !SB.key) return;
      var seq = ++mSeq, key = q.toLowerCase();
      fetch(SB.url + "/rest/v1/rpc/member_search", {
        method: "POST",
        headers: { apikey: SB.key, Authorization: "Bearer " + SB.key, "Content-Type": "application/json" },
        body: JSON.stringify({ p_q: q })
      }).then(function (r) { return r.ok ? r.json() : null; }, function () { return null; })
        .then(function (r) {
          if (seq !== mSeq || !dlg || !input) return;           /* stale, or the palette closed */
          if ((input.value || "").trim().toLowerCase() !== key) return;  /* the query moved on */
          var list = r && r.ok && Array.isArray(r.members) ? r.members : [];
          memberHits = list.slice(0, 8).map(function (m) {
            var handle = String(m.handle || "").trim();
            var name = String(m.name || "").trim() || ("@" + handle);
            return { label: name === "@" + handle ? name : name + " · @" + handle,
                     href: "/games/profile/?u=" + encodeURIComponent(handle), kind: "Member", member: true };
          }).filter(function (it) { return it.href !== "/games/profile/?u="; });
          memberQ = key; draw();
        });
    }

    function items() {
      var out = PAGES.map(function (p) { return { label: p[2], href: p[1], kind: "Page", key: (p[0] + " " + p[2]).toLowerCase() }; });
      out.push({ label: "Trophy Cabinet", href: "/trophies/", kind: "Page", key: "trophies trophy cabinet achievements" });
      out.push({ label: "Résumé", href: "/resume/", kind: "Page", key: "resume cv hire work with me" });
      if (Site.owner) out.push({ label: "Dashboard", href: "/b4m8t1v6/", kind: "Owner", key: "dashboard owner stats" });
      return out;
    }
    function score(it, q) {
      var l = it.label.toLowerCase();
      if (l === q) return 0;
      if (l.indexOf(q) === 0) return 1;
      if (it.key.indexOf(q) === 0 || (" " + it.key).indexOf(" " + q) >= 0) return 2;
      if (l.indexOf(q) >= 0 || it.key.indexOf(q) >= 0) return 3;
      return Infinity;
    }
    function compute(q) {
      q = (q || "").trim().toLowerCase();
      var out = [];
      var pool = items().map(function (it) { return { it: it, s: q ? score(it, q) : 4 }; })
        .filter(function (r) { return r.s !== Infinity; }).sort(function (a, b) { return a.s - b.s; });
      pool.forEach(function (r) { out.push(r.it); });
      /* opted-in member profiles matching the current query (loaded live, see lookupMembers) */
      if (q && memberQ === q) memberHits.forEach(function (it) { out.push(it); });
      /* always offer the Wiki-Chip Dex search as the last option — the fallback when a page isn't what you want */
      if (q) out.push({ label: "Search Wiki-Chip Dex for “" + q + "”", href: "/games/?q=" + encodeURIComponent(q), kind: "Search", rop: true });
      return out;
    }
    function draw() {
      var q = (input.value || "").trim().toLowerCase();
      results = compute(input.value); sel = 0; listEl.textContent = "";
      results.forEach(function (it, i) {
        var a = el("a", { href: it.href, class: "ch-srch__item" + (i === 0 ? " is-sel" : "") + (it.rop ? " ch-srch__item--rop" : "") + (it.member ? " ch-srch__item--member" : ""), role: "option", "aria-selected": i === 0 ? "true" : "false" },
          el("span", { class: "ch-srch__label", text: it.label }),
          el("span", { class: "ch-srch__kind", text: it.kind }));
        a.addEventListener("mousemove", function () { move(i); });
        listEl.appendChild(a);
      });
      if (!results.length) listEl.appendChild(el("p", { class: "ch-srch__empty", text: "No pages match. Try the Wiki-Chip Dex search." }));
      lookupMembers(q);
    }
    function move(i) {
      if (!results.length) return;
      i = (i + results.length) % results.length; if (i === sel) return;
      var nodes = listEl.querySelectorAll(".ch-srch__item");
      if (nodes[sel]) { nodes[sel].classList.remove("is-sel"); nodes[sel].setAttribute("aria-selected", "false"); }
      sel = i;
      if (nodes[sel]) { nodes[sel].classList.add("is-sel"); nodes[sel].setAttribute("aria-selected", "true"); try { nodes[sel].scrollIntoView({ block: "nearest" }); } catch (e) {} }
    }
    function build() {
      if (dlg) return dlg;
      input = el("input", { type: "search", class: "ch-srch__input", placeholder: "Search pages, or jump to Wiki-Chip Dex…", "aria-label": "Search", autocomplete: "off", spellcheck: "false" });
      listEl = el("ul", { class: "ch-srch__list", role: "listbox", "aria-label": "Results" });
      var body = el("div", { class: "ch-srch" }, input, listEl);
      dlg = Site.modal({ id: "ch-search", title: "Search", className: "ch-srch__modal", body: body });
      input.addEventListener("input", draw);
      input.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); move(sel + 1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); move(sel - 1); }
        else if (e.key === "Enter") { var node = listEl.querySelectorAll(".ch-srch__item")[sel]; if (node) { e.preventDefault(); sfx("nav"); node.click(); } }
      });
      dlg.addEventListener("close", function () { dlg.remove(); dlg = null; });
      return dlg;
    }
    function openSearch() {
      build(); input.value = ""; draw(); Site.dialog.open(dlg);
      setTimeout(function () { try { input.focus(); } catch (e) {} }, 30);
    }

    var btn = el("button", { type: "button", class: "sx-iconbtn ch-search", style: { order: "15" }, "aria-label": "Search", title: "Search ( / )" },
      svg('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'));
    btn.addEventListener("click", function () { sfx("open"); openSearch(); });
    var toolbar = Site.tools(); if (toolbar) toolbar.appendChild(btn);

    document.addEventListener("keydown", function (e) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.documentElement.hasAttribute("data-arcade-input")) return;   /* a playable game owns input */
      var t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (dlg && dlg.open) return;
      e.preventDefault(); sfx("open"); openSearch();
    });
  }, "chrome:search");

  /* ====================================================================================================
   * Footer stamp (idea #75) — a quiet "Last updated <date>" from the host's latest commit. The host is
   * kept out of sight: no link, and nothing on the stamp names where the site lives. Hidden if undated.
   * ==================================================================================================== */
  Site.ready(function () {
    if (!feat("lastUpdated")) return;
    var foot = document.querySelector("footer"); if (!foot) return;
    var repo = "damananders/damananders.github.io";
    var stamp = el("p", { class: "ch-stamp" });
    var here = Site.page, links = el("p", { class: "ch-links" });
    [["links", "/links/", "Links I Like"], ["changelog", "/changelog/", "What's New"], ["uses", "/uses/", "Uses"], ["stream", "/stream/", "Stream"], ["dash", "/b4m8t1v6/", "Dashboard"]].forEach(function (l) {
      if (l[0] === here || (l[0] === "dash" && !Site.owner)) return;
      if (links.firstChild) links.appendChild(document.createTextNode("  ·  "));
      links.appendChild(el("a", { href: l[1], text: l[2] }));
    });
    if (links.firstChild && feat("footerLinks")) foot.appendChild(links);

    /* a gentle, honest support line — the end-of-page moment, framed as covering real costs, never a nag */
    var kofi = (Site.config && Site.config.kofi) || {};
    if (feat("supportLine") && /^https:\/\//.test(String(kofi.url || ""))) {
      var sup = el("p", { class: "ch-support" },
        document.createTextNode("These are free fan projects I build for fun. If one made your day, you can "),
        el("a", { class: "ch-support__link", href: "/support/" }, "help cover the hosting 💛"),
        document.createTextNode(" — no pressure, ever."));
      foot.appendChild(sup);
    }

    /* other channels (site-config channels): one small badge per link that is filled in */
    var ch = (Site.config && Site.config.channels) || {}, NAMES = { youtube: "YouTube", tiktok: "TikTok", x: "X", instagram: "Instagram", bluesky: "Bluesky" };
    var badges = el("p", { class: "ch-channels" });
    Object.keys(NAMES).forEach(function (k) {
      var u = String(ch[k] || ""); if (!/^https:\/\//.test(u)) return;
      badges.appendChild(el("a", { class: "ch-channel ch-channel--" + k, href: u, target: "_blank", rel: "noopener me", text: NAMES[k] }));
    });
    if (badges.firstChild && feat("channelBadges")) foot.appendChild(badges);

    /* Retro visitor counter — self-healing. It caches the last number so a hiccup never blanks it,
       and prefers the already-live GoatCounter total (reliable) with the abacus counter as a fallback. */
    var cc = (Site.config && Site.config.counter) || {};
    var gcCode = (Site.config && Site.config.analytics && Site.config.analytics.goatcounter) || "";
    if (feat("visitorCounter") && (cc.provider === "abacus" || cc.provider === "goatcounter")) {
      var CKEY = "ch.count";
      var drawCounter = function (n) {
        n = Math.max(0, Math.floor(Number(n) || 0));
        var old = foot.querySelector(".ch-counter"); if (old && old.parentNode) old.parentNode.removeChild(old);
        var digits = String(n); while (digits.length < 6) digits = "0" + digits;
        var box = el("p", { class: "ch-counter", "aria-label": "Total visitors: " + n });
        box.appendChild(el("span", { class: "ch-counter__label", "aria-hidden": "true", text: "Total Visitors" }));
        var reel = el("span", { class: "ch-counter__reel", "aria-hidden": "true" });
        digits.split("").forEach(function (d) { reel.appendChild(el("i", { text: d })); });
        box.appendChild(reel);
        if (stamp && stamp.parentNode === foot) foot.insertBefore(box, stamp); else foot.appendChild(box);
      };
      /* paint the last known value right away, so the counter is never blank while we refresh */
      try { var cv = parseInt(localStorage.getItem(CKEY) || "", 10); if (isFinite(cv)) drawCounter(cv); } catch (e) {}
      /* source chain: GoatCounter total first (when chosen), abacus as the fallback; first good number wins */
      var counted = false; try { counted = sessionStorage.getItem("ch.counted") === "1"; } catch (e) {}
      var srcs = [];
      if (cc.provider === "goatcounter" && /^[\w-]{1,64}$/.test(gcCode)) srcs.push({
        url: "https://" + gcCode + ".goatcounter.com/counter/" + encodeURIComponent(cc.path || "TOTAL") + ".json",
        pick: function (j) { var v = j && (j.count_unique != null ? j.count_unique : j.count); v = parseInt(String(v == null ? "" : v).replace(/[^\d]/g, ""), 10); return isFinite(v) ? v : null; }
      });
      if (/^[\w-]{3,64}$/.test(cc.namespace || "") && /^[\w-]{1,64}$/.test(cc.key || "")) srcs.push({
        url: "https://abacus.jasoncameron.dev/" + (counted || Site.owner ? "get" : "hit") + "/" + cc.namespace + "/" + cc.key,
        pick: function (j) { var v = j && (typeof j.value === "number" ? j.value : j.count); if (typeof v === "number") return v; v = parseInt(v, 10); return isFinite(v) ? v : null; }
      });
      (function tryNext(i) {
        if (i >= srcs.length || !Site.fetchJSON) return;
        Site.fetchJSON(srcs[i].url, { timeout: 5000 }).then(function (j) {
          var n = srcs[i].pick(j);
          if (n == null || !isFinite(n)) { tryNext(i + 1); return; }
          try { sessionStorage.setItem("ch.counted", "1"); localStorage.setItem(CKEY, String(n)); } catch (e) {}
          drawCounter(n);
        }).catch(function () { tryNext(i + 1); });
      })(0);
    }
    foot.appendChild(stamp);
    function render(dateStr) {
      stamp.textContent = "";
      if (dateStr) stamp.appendChild(el("span", { class: "ch-stamp__when", text: "Last updated " + dateStr }));
    }
    render("");
    if (Site.fetchJSON) Site.fetchJSON("https://api.github.com/repos/" + repo + "/commits?per_page=1", { ttl: 3600, timeout: 6000 }).then(function (j) {
      try {
        var iso = j && j[0] && j[0].commit && (j[0].commit.author || j[0].commit.committer || {}).date;
        if (iso) render(Site.fmtDate ? Site.fmtDate(iso.slice(0, 10)) : iso.slice(0, 10));
      } catch (e) {}
    }).catch(function () {});
  }, "chrome:stamp");
})();
