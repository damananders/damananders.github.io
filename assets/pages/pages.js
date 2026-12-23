/* pages/pages.js — behaviour for the small standalone pages: /changelog/, /uses/, /stream/, /dash/. Prefix pg-. */
(function () {
  "use strict";
  if (!window.Site) return;
  var Site = window.Site, el = Site.el, doc = document, cfg = Site.config || {};
  function $(id) { return doc.getElementById(id); }
  function safeUrl(u) { u = String(u || ""); return /^(\/(?!\/)|https:\/\/)/.test(u) ? u : ""; }

  /* ====================================== /changelog/ ====================================== */
  if (Site.page === "changelog") Site.ready(function () {
    var box = $("pg-log"), bar = $("pg-filter"); if (!box || !bar) return;
    var TAGS = { all: "Everything", site: "Site", anyps: "AnyPS", anderscraft: "AndersCraft", games: "Ratings" };
    var VAULT = /personal vault|my vault|the vault/i, pick = "all", items = [];
    try { var h = location.hash.slice(1); if (TAGS[h]) pick = h; } catch (e) {}
    var STEP = 14, shown = STEP;         /* updates on the road to begin with; the button at the end adds more */
    function day(g) {
      var ul = el("ul");
      g.rows.forEach(function (n) {
        var url = safeUrl(n.url), tag = TAGS[n.tag] ? n.tag : "site";
        ul.appendChild(el("li", { class: "pg-tag--" + tag }, el("span", { class: "pg-pill", text: TAGS[tag] }),
          url ? el("a", { class: "pg-log__title", href: url, text: n.title }) : el("span", { class: "pg-log__title", text: n.title }),
          n.body ? el("p", { class: "pg-log__body", text: String(n.body) }) : null));
      });
      return el("section", { class: "cl-day" + (g.rows.length > 2 ? " is-busy" : "") }, el("div", {}, el("h3", {}, g.k ? el("time", { datetime: g.k, text: Site.fmtDate(g.k) }) : "Recently"), ul));
    }
    function draw() {
      box.textContent = "";
      var rows = items.filter(function (n) { return pick === "all" || n.tag === pick; }), months = [];
      if (!rows.length) { box.appendChild(el("p", { class: "pg-empty", text: "Nothing here yet." })); return; }
      rows.slice(0, shown).forEach(function (n) {
        var k = n.date ? String(n.date).slice(0, 10) : "", m = k.slice(0, 7), last = months[months.length - 1];
        if (!last || last.m !== m) months.push(last = { m: m, days: [] });
        var d = last.days[last.days.length - 1];
        if (!d || d.k !== k) last.days.push(d = { k: k, rows: [] });
        d.rows.push(n);
      });
      box.appendChild(el("i", { class: "cl-road", "aria-hidden": "true" }));
      box.appendChild(el("div", { class: "cl-lane", "aria-hidden": "true" }, el("div", { class: "cl-car" }, el("img", { src: "/assets/rooms/car.webp?v=1", alt: "", width: "300", height: "540" }))));
      months.forEach(function (m) { box.appendChild(month(m)); });
      if (rows.length > shown) {
        var more = el("button", { type: "button", class: "cl-more", text: "Drive further back, " + (rows.length - shown) + " more" });
        more.addEventListener("click", function () {
          var at = shown, y = window.scrollY; shown += STEP * 2; Site.sfx("open"); draw(); window.scrollTo(0, y);
          var li = box.querySelectorAll(".cl-day li")[at]; if (li) { li.setAttribute("tabindex", "-1"); li.focus({ preventScroll: true }); }
        });
        box.appendChild(more);
      }
    }
    function month(m) {
      var name = "Recently";
      if (m.m) try { name = new Date(m.m + "-15T12:00:00").toLocaleDateString(undefined, { month: "long", year: "numeric" }); } catch (e) { name = m.m; }
      var s = el("section", { class: "cl-month" }, el("h2", { text: name }));
      m.days.forEach(function (d) { s.appendChild(day(d)); });
      return s;
    }
    /* the car faces the way you are scrolling */
    var lastY = window.scrollY;
    window.addEventListener("scroll", function () {
      var y = window.scrollY; if (Math.abs(y - lastY) < 24) return;
      var car = box.querySelector(".cl-car"); if (car) car.classList.toggle("is-back", y < lastY); lastY = y;
    }, { passive: true });
    Object.keys(TAGS).forEach(function (k) {
      var b = el("button", { type: "button", class: "pg-chip", "aria-pressed": String(k === pick), text: TAGS[k] });
      b.addEventListener("click", function () {
        pick = k; shown = STEP; Array.prototype.forEach.call(bar.children, function (c) { c.setAttribute("aria-pressed", String(c === b)); });
        try { history.replaceState(null, "", k === "all" ? location.pathname : "#" + k); } catch (e) {}
        Site.sfx("toggle"); draw();
      });
      bar.appendChild(b);
    });
    Site.news().then(function (all) {
      items = (all || []).filter(function (n) { return n.tag !== "vault" && !(Site.owner ? false : VAULT.test(n.title + " " + (n.body || ""))); });
      draw();
    });
  }, "changelog");

  /* ====================================== /stream/ ====================================== */
  if (Site.page === "stream") Site.ready(function () {
    var stage = $("pg-stage"), off = $("pg-off"), lead = $("pg-stream-lead"); if (!stage || !off) return;
    var channel = (cfg.twitch && cfg.twitch.channel) || "", shown = false;
    var tw = $("pg-tw"); if (tw && channel) tw.href = "https://www.twitch.tv/" + encodeURIComponent(channel);
    var past = $("st-past"); if (past && channel) past.href = "https://www.twitch.tv/" + encodeURIComponent(channel) + "/videos";
    snow($("st-snow"));
    function host() { return location.hostname || "damananders.com"; }
    function show(s) {
      if (shown) return; shown = true;
      var base = "parent=" + encodeURIComponent(host());
      stage.textContent = "";
      stage.appendChild(el("div", { class: "pg-player" }, el("iframe", { src: "https://player.twitch.tv/?channel=" + encodeURIComponent(channel) + "&" + base + "&muted=true", title: "Live stream", allowfullscreen: "", allow: "autoplay; fullscreen" })));
      var chat = el("div", { class: "pg-chat" });
      stage.appendChild(chat);
      /* custom on-brand chat (anonymous IRC read); falls back to the Twitch chat embed if it isn't loaded */
      if (window.StreamChat) window.StreamChat.mount(chat, channel);
      else chat.appendChild(el("iframe", { src: "https://www.twitch.tv/embed/" + encodeURIComponent(channel) + "/chat?" + base + "&darkpopout", title: "Stream chat" }));
      stage.hidden = false; off.hidden = true; doc.body.classList.add("is-live");
      if (lead) lead.textContent = s && s.uptime ? "Live now, on air for " + s.uptime + "." : "Live now.";
      Site.sfx("success");
    }
    function hide() {
      if (shown) { try { if (window.StreamChat) window.StreamChat.unmount(); } catch (e) {} stage.textContent = ""; shown = false; }
      stage.hidden = true; off.hidden = false; doc.body.classList.remove("is-live");
      if (lead) lead.textContent = "The stream is off at the moment.";
    }
    /* the idle screen shows quiet static, about eight frames a second, and only while someone can see it */
    function snow(cv) {
      if (!cv) return; var c = cv.getContext("2d"), im = c.createImageData(cv.width, cv.height), d = im.data, n = 0;
      function frame() {
        n++; for (var i = 0; i < d.length; i += 4) { var y = (i / 4 / cv.width) | 0, v = Math.random() * 62 + (((y + n * 3) % 144) < 16 ? 26 : 0); d[i] = v * .9; d[i + 1] = v * .85; d[i + 2] = v * 1.15; d[i + 3] = 255; }
        c.putImageData(im, 0, 0);
      }
      frame(); setInterval(function () { if (!off.hidden && !doc.hidden && !Site.reducedMotion && !doc.documentElement.hasAttribute("data-lite")) frame(); }, 125);
    }
    function check() {
      if (!channel || !Site.live || !Site.live.twitch) { hide(); return; }
      Site.live.twitch().then(function (s) { if (s && s.live) show(s); else hide(); }).catch(hide);
    }
    check();
    setInterval(function () { if (!doc.hidden) check(); }, 125000);
  }, "stream");

  /* ====================================== /dash/ (owner only) ====================================== */
  if (Site.page === "dash") Site.ready(function () {
    var grid = $("pg-dash"), nope = $("pg-nope"); if (!grid || !nope) return;
    if (!Site.owner) { nope.hidden = false; var l = $("pg-dash-lead"); if (l) l.textContent = ""; return; }
    grid.hidden = false;
    function tile(title, href) {
      var val = el("strong", { class: "pg-tile__val", text: "…" }), sub = el("span", { class: "pg-tile__sub" });
      var t = el(href ? "a" : "div", href ? { class: "pg-tile", href: href } : { class: "pg-tile" }, el("small", { text: title }), val, sub);
      grid.appendChild(t);
      return { set: function (v, s, state) { val.textContent = v; sub.textContent = s || ""; t.setAttribute("data-state", state || ""); } };
    }
    var tTw = tile("Twitch", "/stream/"), tDc = tile("Discord", (window.SITE && SITE.discord) || null), tSign = tile("AndersCraft sign-ups", "/anderscraft/"),
      tRealm = tile("AndersCraft realms", "/anderscraft/"), tAny = tile("AnyPS", "/anyps/"), tDl = tile("AnyPS downloads", "/anyps/"),
      tKo = tile("Ko-fi goal", cfg.kofi && cfg.kofi.url), tUp = tile("Site last updated", "/changelog/"), tNews = tile("Latest update", "/changelog/"), tTro = tile("Your trophies");
    function load() {
      Site.live.twitch().then(function (s) { if (!s) tTw.set("Unknown", "The lookup did not answer."); else tTw.set(s.live ? "Live" : "Offline", s.live && s.uptime ? "On air for " + s.uptime : "", s.live ? "ok" : ""); });
      Site.live.discord().then(function (s) { if (!s) tDc.set("Unknown", "The lookup did not answer."); else tDc.set(Site.fmtNum(s.members) + " members", Site.fmtNum(s.online) + " online now", "ok"); });
      Site.live.signup().then(function (v) { tSign.set(v === "up" ? "Open" : "Offline", v === "up" ? "The sign-up service is answering." : "The sign-up service is not reachable.", v === "up" ? "ok" : "bad"); });
      Site.live.realms().then(function (s) {
        if (!s || !Array.isArray(s.realms)) {
          var hasUrl = !!(cfg.anderscraft && cfg.anderscraft.statusUrl) || !!(window.SITE && SITE.anderscraft && SITE.anderscraft.statusUrl);
          tRealm.set(hasUrl ? "Offline" : "Not tracked", hasUrl ? "Status endpoint isn't answering." : "No status endpoint set.", hasUrl ? "bad" : ""); return;
        }
        var p = 0, up = 0; s.realms.forEach(function (r) { p += r.players || 0; if (r.online) up++; });
        tRealm.set(Site.fmtNum(p) + " players", up + " of " + s.realms.length + " realms up", up === s.realms.length ? "ok" : "bad");
      });
      var a = (window.SITE && SITE.anyps) || {};
      tAny.set(a.version ? "V" + a.version : "Unknown", a.date ? "Published " + Site.fmtDate(a.date) : "");
      var repo = String(a.githubRepo || "").trim();
      if (!repo) tDl.set("Via Google Drive", "Not tracked on GitHub");
      else Site.live.releases().then(function (r) { if (!r) tDl.set("Unavailable", "Couldn't reach the releases repo.", "bad"); else tDl.set(Site.fmtNum(r.downloads), "Across all releases, latest " + r.tag, "ok"); });
      var g = cfg.kofi && cfg.kofi.goal;
      if (g && isFinite(g.target) && g.target > 0) tKo.set((g.currency || "$") + (g.current || 0) + " of " + (g.currency || "$") + g.target, Math.round(100 * (g.current || 0) / g.target) + "% this month");
      else tKo.set("No goal set", "");
      Site.fetchJSON("https://api.github.com/repos/damananders/damananders.github.io/commits?per_page=1", { ttl: 600 }).then(function (j) {
        var c = j && j[0] && j[0].commit; if (!c) { tUp.set("Unknown", ""); return; }
        tUp.set(Site.fmtDate(((c.author || {}).date || "").slice(0, 10)), String(c.message || "").split("\n")[0].slice(0, 90));
      });
      Site.news().then(function (all) { var n = all && all[0]; if (n) tNews.set(n.title, n.date ? Site.fmtDate(n.date) : ""); else tNews.set("None", ""); });
      var got = Site.store.get("trophies", {}) || {}; tTro.set(Object.keys(got).length + " earned", "In this browser");
    }
    load();
    setInterval(function () { if (!doc.hidden) load(); }, 120000);
    grid.parentNode.appendChild(el("p", { class: "pg-note", text: "Refreshes every two minutes. This page appears only in browsers that have opened the site with ?owner. To leave owner view, open any page with ?owner=0." }));
  }, "dash");
})();
