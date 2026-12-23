/* pages/account.js, the native DMA Account page (/account/).
 *
 * SITE-owned front end for the native-account system (see the "DMA Accounts — Native Sign-up Plan" and the
 * backend contract at /mnt/project-files/site-hub/rateopedia/DMA_ACCOUNTS_API.md). Two ways to a full account:
 * a standalone DMA Account (email + password) or Continue with Discord; either can link the other to become a
 * joint account and sign in whichever way they like.
 *
 * The Supabase auth backend (email provider, SMTP, captcha, schema, the member-gate change) lives on the
 * Wiki-Chip Dex / Supabase side (SQL 32). This file only calls it, and stays dark behind
 * Site.config.features.accounts (DEFAULT OFF, opt-in, not the usual !== false) until the owner finishes the
 * dashboard steps in DMA_ACCOUNTS_SETUP.md (email provider, confirm email, manual linking, SMTP, Turnstile,
 * redirect allow-list https://damananders.com/**). When the flag is off, or the backend can't be
 * reached, the page shows a friendly "almost ready" state instead of a broken form.
 */

const SB = (window.Site && Site.sb) || {};
const CAPTCHA_KEY = (Site.config && Site.config.captcha && Site.config.captcha.turnstile) || "";
const root = document.getElementById("ac-root");

/* ---------- tiny helpers (no games.common.js, this page is SITE-owned and self-contained) ---------- */
function feat(name) { var f = (Site.config && Site.config.features) || {}; return f[name] === true; } /* opt-IN */
function toast(msg, type) { try { if (window.Site && Site.toast) Site.toast(msg, { type: type || "info" }); } catch (e) {} }
function el(tag, attrs, html) {
  var n = document.createElement(tag);
  if (attrs) for (var k in attrs) { if (k === "class") n.className = attrs[k]; else if (k === "html") n.innerHTML = attrs[k]; else if (k === "text") n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); }
  if (html != null) n.innerHTML = html;
  return n;
}
function clear() { while (root.firstChild) root.removeChild(root.firstChild); }
/* our sections are inserted after site.js has already wired its reveal observer, so hand them over now */
function revealIn() { try { if (window.Site && Site.reveal) Site.reveal("#ac-root [data-reveal]"); } catch (e) {} }
function val(id) { var n = document.getElementById(id); return n ? n.value : ""; }
function say(node, msg, kind) { if (!node) return; node.textContent = msg || ""; node.className = "ac-msg" + (kind ? " ac-msg--" + kind : ""); }
function escapeHtml(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

/* ---------- lazy Supabase client (same CDN + pattern as assets/sync.js) ---------- */
var SUPA_REF = (String(SB.url || "").match(/^https:\/\/([a-z0-9-]+)\.supabase/i) || [])[1] || "";
var AUTH_LS = SUPA_REF ? "sb-" + SUPA_REF + "-auth-token" : "";
var _sb = null, _sbLoad = null;
function supa() {
  if (_sb) return Promise.resolve(_sb);
  if (_sbLoad) return _sbLoad;
  if (!SB.url || !SB.key) return Promise.resolve(null);
  _sbLoad = import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm")
    .then(function (m) { _sb = m.createClient(SB.url, SB.key); return _sb; })
    .catch(function () { return null; });
  return _sbLoad;
}
function hasSession() {
  if (!AUTH_LS) return false;
  try { var raw = localStorage.getItem(AUTH_LS); if (!raw) return false; var s = JSON.parse(raw); var sess = (s && s.currentSession) || s; return !!(sess && sess.access_token); } catch (e) { return false; }
}

/* ---------- Turnstile captcha (mounts only when the owner has set a site key) ----------
   Each form (sign-up, sign-in) gets its OWN widget and token. Turnstile tokens are single-use and expire
   after ~5 minutes, so every widget is reset after each attempt (pass or fail) and on expiry/error. Before
   this, one widget served both forms and was never reset: once a token was spent (a sign-up, a typo'd
   password) every later sign-in was rejected by Supabase as "captcha verification process failed", which
   the page reported as a wrong password. */
var _cap = {};                              /* form key -> { id: widgetId, token: "" } */
var _turnstileLoaded = false, _turnstileWaiters = [];
function loadTurnstile(cb) {
  if (window.turnstile) { cb(); return; }
  _turnstileWaiters.push(cb);
  if (_turnstileLoaded) return;
  _turnstileLoaded = true;
  var s = document.createElement("script");
  s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
  s.async = true; s.defer = true;
  s.onload = function () { var w = _turnstileWaiters; _turnstileWaiters = []; w.forEach(function (f) { try { f(); } catch (e) {} }); };
  document.head.appendChild(s);
}
function mountCaptcha(hostId, key) {
  if (!CAPTCHA_KEY) return;                 /* no key yet → captcha skipped until the owner wires it */
  key = key || hostId;
  var host = document.getElementById(hostId);
  if (!host) return;
  host.setAttribute("aria-hidden", "false");
  var old = _cap[key];
  if (old && old.id != null) { try { window.turnstile.remove(old.id); } catch (e) {} }
  var slot = _cap[key] = { id: null, token: "" };
  var tries = 0;
  loadTurnstile(function render() {
    if (host.firstChild) return;
    if (!document.body.contains(host)) { if (++tries < 40) setTimeout(render, 50); return; }
    try {
      slot.id = window.turnstile.render(host, {
        sitekey: CAPTCHA_KEY,
        callback: function (t) { slot.token = t || ""; },
        "expired-callback": function () { slot.token = ""; try { window.turnstile.reset(slot.id); } catch (e) {} },
        "error-callback": function () { slot.token = ""; },
        "timeout-callback": function () { slot.token = ""; }
      });
    } catch (e) {}
  });
}
function resetCaptcha(key) {
  var slot = _cap[key]; if (!slot) return;
  slot.token = "";
  try { if (window.turnstile && slot.id != null) window.turnstile.reset(slot.id); } catch (e) {}
}
/* add captchaToken to an options object only when we actually have one */
function withCaptcha(opts, key) { opts = opts || {}; var slot = _cap[key]; if (CAPTCHA_KEY && slot && slot.token) opts.captchaToken = slot.token; return opts; }
function captchaReady(msg, key) {
  var slot = _cap[key];
  if (CAPTCHA_KEY && !(slot && slot.token)) { say(msg, "Please finish the security check just above the button first.", "warn"); return false; }
  return true;
}
var CAPTCHA_FAIL = "Security check expired. Please try again. It refreshes on its own, so wait for the tick and press the button once more.";
function isCaptchaErr(m) { return /captcha/i.test(String(m || "")); }

/* ---------- SVG bits ---------- */
var DISCORD_SVG = '<svg viewBox="0 0 127.14 96.36" aria-hidden="true" fill="currentColor"><path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/></svg>';
var TICK_SVG = '<svg class="ac-tick" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';

/* ---------- validation ---------- */
function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim()); }
function validHandle(v) { return /^[a-z0-9_]{3,20}$/i.test(String(v || "").trim()); }
function pwIssues(v) { v = String(v || ""); var out = []; if (v.length < 8) out.push("at least 8 characters"); if (!/[a-z]/i.test(v)) out.push("a letter"); if (!/[0-9]/.test(v)) out.push("a number"); return out; }

/* ---------- small DOM builders ---------- */
function field(id, label, type, placeholder, extra) {
  var wrap = el("label", { class: "ac-field", for: id });
  wrap.appendChild(el("span", { class: "ac-label", text: label }));
  var inp = el("input", { class: "ac-input", id: id, type: type, placeholder: placeholder || "" });
  if (extra) for (var k in extra) inp.setAttribute(k, extra[k]);
  wrap.appendChild(inp);
  return wrap;
}
var busy = false;
function lock(btn, v, labelBusy) { busy = v; if (!btn) return; btn.disabled = v; if (v) { btn.dataset.label = btn.textContent; btn.textContent = labelBusy || "Working…"; } else if (btn.dataset.label) { btn.textContent = btn.dataset.label; } }

/* ---------- "coming soon" state (flag off / no backend) ---------- */
function renderComingSoon() {
  clear();
  var card = el("section", { class: "ac-pane ac-soon", "data-reveal": "" });
  card.appendChild(el("div", { class: "ac-soon__badge", text: "Almost ready" }));
  card.appendChild(el("h2", { text: "DMA Accounts are on the way" }));
  card.appendChild(el("p", { class: "lead", html: "Native sign-up is being built right now. Very soon you'll be able to create a standalone <strong>DMA Account</strong> with just an email, or carry on with Discord, your choice." }));
  var row = el("div", { class: "pg-actions" });
  if (hasSession()) row.appendChild(el("a", { class: "btn", href: "/games/profile/", text: "Go to your profile" }));
  else { var dc = el("button", { class: "btn ac-btn--discord", type: "button", html: DISCORD_SVG + "<span>Continue with Discord</span>" }); dc.addEventListener("click", startDiscord); row.appendChild(dc); }
  row.appendChild(el("a", { class: "btn ghost", href: "/", text: "Back to the hub" }));
  card.appendChild(row);
  root.appendChild(card);
  revealIn();
}

/* ---------- Discord OAuth (sends through /games/, the only allow-listed sign-in return) ---------- */
function startDiscord() {
  supa().then(function (sb) {
    if (!sb) { toast("Couldn't start Discord sign-in. Try again in a moment.", "err"); return; }
    try { localStorage.setItem("site.syncReturn", location.pathname + location.search); } catch (e) {}
    sb.auth.signInWithOAuth({ provider: "discord", options: { scopes: "identify guilds.members.read", redirectTo: location.origin + "/games/" } });
  });
}

/* ---------- the card on the left: fills in as you type, shows who you are once signed in ---------- */
function setCard(name, handle, verified) {
  var n = document.getElementById("ac-id-name"), h = document.getElementById("ac-id-at"), v = document.getElementById("ac-id-ok");
  if (n) n.textContent = (name || "").trim() || "Your name";
  if (h) h.textContent = "@" + ((handle || "").trim() || "handle");
  if (v) v.hidden = !verified;
}
(function tilt() {
  var box = document.querySelector(".ac-id"), card = box && box.firstElementChild;
  if (!card || !(window.matchMedia && matchMedia("(hover:hover)").matches) || Site.reducedMotion) return;
  window.addEventListener("pointermove", function (e) {
    var r = box.getBoundingClientRect(), x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / innerWidth * 1.6)), y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / innerHeight * 1.6));
    card.style.setProperty("--rx", (-y * 9).toFixed(2) + "deg"); card.style.setProperty("--ry", (x * 13).toFixed(2) + "deg"); card.style.setProperty("--sx", (50 + x * 60).toFixed(1) + "%");
  }, { passive: true });
})();

/* ---------- signed-out: one step at a time ----------
   choose -> Discord, or make an account (name, email, password), or sign in. Every field stays in one real form,
   so going back keeps what was typed; only the current step is shown. */
function renderSignedOut() { renderChoose(); }
function pane(title, sub, back) {
  clear();
  var p = el("section", { class: "ac-pane" });
  if (back) { var b = el("button", { class: "ac-back", type: "button", text: "Back" }); b.addEventListener("click", back); p.appendChild(b); }
  p.appendChild(el("h2", { text: title })); if (sub) p.appendChild(el("p", { class: "ac-sub", text: sub }));
  root.appendChild(p); return p;
}
function renderChoose() {
  setCard();
  var p = pane("How do you want to get in?");
  var dc = el("button", { class: "ac-pick ac-pick--discord", type: "button", html: DISCORD_SVG + "<span><b>Continue with Discord</b>One tap, nothing new to remember.</span>" });
  dc.addEventListener("click", startDiscord); p.appendChild(dc);
  var mk = el("button", { class: "ac-pick ac-pick--new", type: "button", html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span><b>Make an account with my email</b>Three short steps. You get everything a Discord member gets.</span>' });
  mk.addEventListener("click", function () { renderCreate(); }); p.appendChild(mk);
  var si = el("button", { class: "ac-pick", type: "button", html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h5v16h-5M4 12h11M11 8l4 4-4 4"/></svg><span><b>Sign in</b>I already have a DMA Account.</span>' });
  si.addEventListener("click", function () { renderSignIn(); }); p.appendChild(si);
}
function renderCreate() {
  var at = 0, titles = ["What should people call you?", "What's your email?", "Pick a password"], subs = ["Your name shows on your profile. Your handle is your address on the site.", "I'll send one link to confirm it's you.", "At least 8 characters, with a letter and a number."];
  var p = pane(titles[0], subs[0], function () { if (busy) return; if (at === 0) renderChoose(); else show(at - 1); });
  var h2 = p.querySelector("h2"), sub = p.querySelector(".ac-sub");
  var dots = el("ol", { class: "ac-dots", "aria-label": "Steps" }); ["Name", "Email", "Password"].forEach(function (t) { dots.appendChild(el("li", { text: t })); });
  p.insertBefore(dots, h2);
  var cf = el("form", { class: "ac-fields", novalidate: "" }), steps = [0, 1, 2].map(function () { var d = el("div", { class: "ac-step" }); cf.appendChild(d); return d; });
  steps[0].appendChild(field("ac-su-name", "Display name", "text", "What people will see", { autocomplete: "nickname" }));
  var hf = field("ac-su-handle", "Handle", "text", "letters, numbers, underscores", { autocomplete: "username", autocapitalize: "none", spellcheck: "false" });
  hf.appendChild(el("span", { class: "ac-hint", id: "ac-su-handle-hint" })); steps[0].appendChild(hf);
  steps[1].appendChild(field("ac-su-email", "Email", "email", "you@example.com", { autocomplete: "email" }));
  steps[2].appendChild(pwField("ac-su-pw", "Password", "at least 8 characters", "new-password"));
  steps[2].appendChild(el("div", { class: "ac-captcha", id: "ac-captcha", "aria-hidden": "true" }));
  var cmsg = el("p", { class: "ac-msg", id: "ac-su-msg", role: "status" }); cf.appendChild(cmsg);
  var cbtn = el("button", { class: "btn ac-cta", type: "submit", text: "Next" }); cf.appendChild(cbtn);
  var fine = el("p", { class: "ac-fine", text: "No link after a minute? Check your spam or junk folder." }); cf.appendChild(fine);
  p.appendChild(cf);
  var nin = cf.querySelector("#ac-su-name"), hin = hf.querySelector(".ac-input"), hintEl = hf.querySelector(".ac-hint"), hT = 0;
  function paint() { setCard(nin.value, hin.value); }
  nin.addEventListener("input", paint);
  cf.addEventListener("input", function () { say(cmsg, ""); });
  hin.addEventListener("input", function () {
    paint(); clearTimeout(hT); var v = hin.value.trim();
    if (!v) { hintEl.textContent = ""; hintEl.className = "ac-hint"; return; }
    if (!validHandle(v)) { hintEl.textContent = "3 to 20 letters, numbers or underscores"; hintEl.className = "ac-hint ac-hint--warn"; return; }
    hintEl.textContent = "Checking…"; hintEl.className = "ac-hint";
    hT = setTimeout(function () { checkHandle(v, hintEl); }, 400);
  });
  function wrong() {                                       /* the reason this step isn't finished, or nothing */
    if (at === 0) return !val("ac-su-name").trim() ? "Pick a display name first." : !validHandle(val("ac-su-handle")) ? "A handle is 3 to 20 letters, numbers or underscores." : "";
    if (at === 1) return validEmail(val("ac-su-email")) ? "" : "That email doesn't look right.";
    return "";
  }
  function show(n) {
    at = n; steps.forEach(function (d, i) { d.hidden = i !== n; });
    Array.prototype.forEach.call(dots.children, function (d, i) { d.className = i < n ? "is-done" : i === n ? "is-on" : ""; if (i === n) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current"); });
    h2.textContent = titles[n]; sub.textContent = subs[n]; cbtn.textContent = n === 2 ? "Create my account" : "Next"; fine.hidden = n !== 2; say(cmsg, "");
    if (n === 2 && !_cap.su) mountCaptcha("ac-captcha", "su");
    var f = steps[n].querySelector("input"); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
  }
  cf.addEventListener("submit", function (e) {
    e.preventDefault(); if (at === 2) { doSignUp(cbtn, cmsg); return; }
    var w = wrong(); if (w) { say(cmsg, w, "warn"); return; } show(at + 1);
  });
  delete _cap.su; show(0);
}
function renderSignIn() {
  setCard();
  var p = pane("Welcome back", "Sign in with the email you used.", renderChoose);
  var sf = el("form", { class: "ac-fields", novalidate: "" });
  sf.appendChild(field("ac-si-email", "Email", "email", "you@example.com", { autocomplete: "email" }));
  sf.appendChild(pwField("ac-si-pw", "Password", "your password", "current-password"));
  sf.appendChild(el("div", { class: "ac-captcha", id: "ac-si-captcha", "aria-hidden": "true" }));
  var smsg = el("p", { class: "ac-msg", id: "ac-si-msg", role: "status" });
  sf.appendChild(smsg);
  var sbtn = el("button", { class: "btn ac-cta", type: "submit", text: "Sign in" });
  sf.appendChild(sbtn);
  var forgot = el("button", { class: "ac-link", type: "button", text: "Forgot your password?" });
  forgot.addEventListener("click", function () { doReset(smsg); });
  sf.appendChild(forgot);
  sf.addEventListener("submit", function (e) { e.preventDefault(); doSignIn(sbtn, smsg); });
  p.appendChild(sf);
  delete _cap.si; mountCaptcha("ac-si-captcha", "si");
  try { sf.querySelector("input").focus({ preventScroll: true }); } catch (e) {}
}
/* a password box with a Show button */
function pwField(id, label, placeholder, auto) {
  var wrap = el("div", { class: "ac-field" }), inp = el("input", { class: "ac-input", id: id, type: "password", placeholder: placeholder, autocomplete: auto }), row = el("div", { class: "ac-pw" });
  var b = el("button", { type: "button", class: "ac-show", text: "Show", "aria-label": "Show the password" });
  b.addEventListener("click", function () { var on = inp.type === "password"; inp.type = on ? "text" : "password"; b.textContent = on ? "Hide" : "Show"; b.setAttribute("aria-label", on ? "Hide the password" : "Show the password"); });
  wrap.appendChild(el("label", { class: "ac-label", for: id, text: label })); row.appendChild(inp); row.appendChild(b); wrap.appendChild(row); return wrap;
}

function checkHandle(v, hintEl) {
  supa().then(function (sb) {
    if (!sb) { hintEl.textContent = ""; return; }
    sb.rpc("handle_available", { p_handle: v }).then(function (r) {
      var d = r && r.data; if (!d) { hintEl.textContent = ""; return; }
      if (d.available) { hintEl.textContent = "That one is free"; hintEl.className = "ac-hint ac-hint--ok"; }
      else { hintEl.textContent = d.reason || "Already taken"; hintEl.className = "ac-hint ac-hint--warn"; }
    }).catch(function () { hintEl.textContent = ""; });
  });
}

/* ---------- sign-up ---------- */
function doSignUp(btn, msg) {
  if (busy) return;
  var name = val("ac-su-name").trim(), handle = val("ac-su-handle").trim(), email = val("ac-su-email").trim(), pw = val("ac-su-pw");
  if (!name) { say(msg, "Pick a display name first.", "warn"); return; }
  if (!validHandle(handle)) { say(msg, "Handle should be 3–20 letters, numbers or underscores.", "warn"); return; }
  if (!validEmail(email)) { say(msg, "That email doesn't look right.", "warn"); return; }
  var issues = pwIssues(pw);
  if (issues.length) { say(msg, "Password needs " + issues.join(" and ") + ".", "warn"); return; }
  if (!captchaReady(msg, "su")) return;
  lock(btn, true, "Creating…");
  say(msg, "Creating your account…");
  supa().then(function (sb) {
    if (!sb) { done(); return; }
    sb.auth.signUp({
      email: email, password: pw,
      options: withCaptcha({ emailRedirectTo: location.origin + "/account/?confirmed=1", data: { display_name: name, handle: handle } }, "su")
    }).then(function (res) {
      lock(btn, false);
      resetCaptcha("su");                   /* the token is spent either way */
      var err = res && res.error;
      if (err) {
        var m = String(err.message || "");
        if (isCaptchaErr(m)) say(msg, CAPTCHA_FAIL, "warn");
        else say(msg, m || "Couldn't create the account. Please try again.", "err");
        return;
      }
      /* collision: Supabase returns a user with an empty identities array and sends no email */
      var u = res && res.data && res.data.user;
      if (u && Array.isArray(u.identities) && u.identities.length === 0) {
        say(msg, "That email already has an account. Sign in, then add a password from this page.", "warn");
        return;
      }
      say(msg, "Almost there! Check your email for a confirmation link to finish. If it's not in your inbox, look in your spam or junk folder and mark it “Not spam.”", "ok");
      try { if (window.Site && Site.sfx) Site.sfx("win"); } catch (e) {}
    }).catch(function () { resetCaptcha("su"); done(); });
  });
  function done() { lock(btn, false); say(msg, "Accounts are being set up. Check back soon."); }
}

/* ---------- sign-in (email only, handle sign-in would leak which email a handle uses) ---------- */
function doSignIn(btn, msg) {
  if (busy) return;
  var email = val("ac-si-email").trim(), pw = val("ac-si-pw");
  if (!validEmail(email)) { say(msg, "Enter the email you signed up with.", "warn"); return; }
  if (!pw) { say(msg, "Enter your password.", "warn"); return; }
  if (!captchaReady(msg, "si")) return;
  lock(btn, true, "Signing in…");
  say(msg, "Signing you in…");
  supa().then(function (sb) {
    if (!sb) { done(); return; }
    sb.auth.signInWithPassword({ email: email, password: pw, options: withCaptcha({}, "si") })  /* supabase-js reads the token from options.captchaToken only */.then(function (res) {
      lock(btn, false);
      resetCaptcha("si");                   /* single-use token: get a fresh one for any retry */
      var err = res && res.error;
      if (err) {
        var em = String(err.message || "");
        if (isCaptchaErr(em)) say(msg, CAPTCHA_FAIL, "warn");
        else if (/not confirmed|confirm/i.test(em)) say(msg, "Please confirm your email first, check your inbox (and spam) for the link.", "warn");
        else if (/invalid login|invalid credentials/i.test(em)) say(msg, "That email and password don't match.", "err");
        else if (/rate|too many/i.test(em)) say(msg, "Too many tries, wait a minute and try again.", "warn");
        else say(msg, "Couldn't sign in (" + em.slice(0, 120) + "). Please try again.", "err");
        return;
      }
      afterPasswordLogin(sb, msg, function () {
        say(msg, "Welcome back! Taking you in…", "ok");
        var back = "/games/profile/";
        try { back = localStorage.getItem("site.syncReturn") || back; localStorage.removeItem("site.syncReturn"); } catch (e) {}
        location.href = back;
      });
    }).catch(function () { resetCaptcha("si"); done(); });
  });
  function done() { lock(btn, false); say(msg, "Accounts are being set up. Check back soon."); }
}

/* ---------- two-factor at sign-in (TOTP challenge) ---------- */
function afterPasswordLogin(sb, msg, onDone) {
  if (!sb.auth.mfa || !sb.auth.mfa.getAuthenticatorAssuranceLevel) { onDone(); return; }
  sb.auth.mfa.getAuthenticatorAssuranceLevel().then(function (r) {
    var d = r && r.data;
    if (d && d.nextLevel === "aal2" && d.currentLevel !== "aal2") renderMfaPrompt(sb, onDone);
    else onDone();
  }).catch(function () { onDone(); });
}
function renderMfaPrompt(sb, onDone) {
  clear();
  var card = el("section", { class: "ac-pane ac-form ac-2fa-gate", "data-reveal": "" });
  card.appendChild(el("h2", { text: "Two-factor code" }));
  card.appendChild(el("p", { class: "ac-sub", text: "Enter the 6-digit code from your authenticator app to finish signing in." }));
  var f = el("form", { class: "ac-fields", novalidate: "" });
  var wrap = el("label", { class: "ac-field", for: "ac-mfa-code" });
  wrap.appendChild(el("span", { class: "ac-label", text: "Authenticator code" }));
  var inp = el("input", { class: "ac-input ac-codein", id: "ac-mfa-code", type: "text", inputmode: "numeric", autocomplete: "one-time-code", maxlength: "7", placeholder: "123456" });
  wrap.appendChild(inp); f.appendChild(wrap);
  var m = el("p", { class: "ac-msg", role: "status" }); f.appendChild(m);
  var b = el("button", { class: "btn ac-cta", type: "submit", text: "Verify & sign in" }); f.appendChild(b);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var code = (inp.value || "").replace(/\s+/g, "");
    if (!/^\d{6}$/.test(code)) { say(m, "Enter the 6-digit code.", "warn"); return; }
    lock(b, true, "Verifying…"); say(m, "Checking…");
    sb.auth.mfa.listFactors().then(function (lf) {
      var tf = (lf && lf.data && lf.data.totp) || [];
      var fac = tf.filter(function (x) { return x.status === "verified"; })[0] || tf[0];
      if (!fac) { lock(b, false); say(m, "No authenticator is set up on this account.", "err"); return; }
      sb.auth.mfa.challenge({ factorId: fac.id }).then(function (ch) {
        if (ch.error) { lock(b, false); say(m, "Couldn't start the check. Try again.", "err"); return; }
        sb.auth.mfa.verify({ factorId: fac.id, challengeId: ch.data.id, code: code }).then(function (v) {
          lock(b, false);
          if (v.error) { say(m, "That code didn't match. Enter the current one.", "err"); return; }
          onDone();
        }).catch(function () { lock(b, false); say(m, "Couldn't verify. Try again.", "err"); });
      }).catch(function () { lock(b, false); say(m, "Couldn't start the check. Try again.", "err"); });
    }).catch(function () { lock(b, false); say(m, "Couldn't reach your account. Try again.", "err"); });
  });
  var cancel = el("button", { class: "ac-link", type: "button", text: "Cancel and sign out" });
  cancel.addEventListener("click", function () { sb.auth.signOut().then(boot).catch(boot); });
  f.appendChild(cancel);
  card.appendChild(f); root.appendChild(card); revealIn();
  try { inp.focus(); } catch (e) {}
}

/* ---------- password reset ---------- */
function doReset(msg) {
  var id = (val("ac-si-email") || "").trim();
  if (!validEmail(id)) { say(msg, "Type your account email above, then tap this again.", "warn"); return; }
  if (!captchaReady(msg, "si")) return;
  say(msg, "Sending a reset link…");
  supa().then(function (sb) {
    if (!sb) { say(msg, "Password reset is being set up. Check back soon."); return; }
    sb.auth.resetPasswordForEmail(id, withCaptcha({ redirectTo: location.origin + "/account/?reset=1" }, "si")).then(function (res) {
      resetCaptcha("si");
      if (res && res.error) say(msg, isCaptchaErr(res.error.message) ? CAPTCHA_FAIL : "Couldn't send the reset link. Try again in a moment.", "err");
      else say(msg, "If that email has an account, a reset link is on its way. Check your spam folder if it's not in your inbox.", "ok");
    }).catch(function () { say(msg, "Password reset is being set up. Check back soon."); });
  });
}

/* ---------- set a new password (arriving via the reset link, ?reset=1) ---------- */
function renderResetForm(linkErr) {
  clear();
  var card = el("section", { class: "ac-pane ac-form ac-reset", "data-reveal": "" });
  card.appendChild(el("h2", { text: "Set a new password" }));
  if (linkErr || !hasSession()) {
    /* stale/used link (email scanners can open one-time links first) or the session didn't come through */
    card.appendChild(el("p", { class: "ac-sub", text: "This reset link has expired or was already used. Reset links work once and only for about an hour. Go back to sign in, choose Forgot your password, and open the newest email." }));
    var again = el("a", { class: "btn ac-cta", href: "/account/", text: "Back to sign in" });
    card.appendChild(again);
    root.appendChild(card); revealIn(); return;
  }
  card.appendChild(el("p", { class: "ac-sub", text: "Pick a new password for your DMA Account." }));
  var f = el("form", { class: "ac-fields", novalidate: "" });
  f.appendChild(pwField("ac-rs-pw", "New password", "at least 8 characters", "new-password"));
  var m = el("p", { class: "ac-msg", role: "status" });
  f.appendChild(m);
  var b = el("button", { class: "btn ac-cta", type: "submit", text: "Save new password" });
  f.appendChild(b);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var pw = val("ac-rs-pw"); var issues = pwIssues(pw);
    if (issues.length) { say(m, "Password needs " + issues.join(" and ") + ".", "warn"); return; }
    lock(b, true, "Saving…"); say(m, "Saving…");
    supa().then(function (sb) {
      if (!sb) { lock(b, false); say(m, "Couldn't reach your account. Try again."); return; }
      sb.auth.updateUser({ password: pw }).then(function (res) {
        lock(b, false);
        var em = res && res.error ? String(res.error.message || "") : "";
        if (em && /session|jwt|token|expired/i.test(em)) say(m, "This reset link has expired. Go back to sign in, choose Forgot your password, and use the newest email.", "err");
        else if (em && /different from the old|same password/i.test(em)) say(m, "Pick a password you haven't used on this account before.", "warn");
        else if (em) say(m, em || "Couldn't update the password.", "err");
        else { say(m, "Password updated. You're all set.", "ok"); setTimeout(function () { location.href = "/account/"; }, 1200); }
      }).catch(function () { lock(b, false); say(m, "Couldn't update the password. Try again."); });
    });
  });
  card.appendChild(f);
  root.appendChild(card);
  revealIn();
}

/* ---------- signed-in: account home (state from my_account()) ---------- */
function renderAccount() {
  clear();
  var card = el("section", { class: "ac-pane ac-home", "data-reveal": "" });
  card.appendChild(el("h2", { html: TICK_SVG + "<span>You're signed in</span>" }));
  var body = el("div", { class: "ac-home__body" });
  body.appendChild(el("p", { class: "lead", text: "Loading your account…" }));
  card.appendChild(body);
  root.appendChild(card);
  revealIn();

  supa().then(function (sb) {
    if (!sb) { body.innerHTML = ""; body.appendChild(el("p", { class: "pg-empty", text: "Couldn't reach your account right now. Try again in a moment." })); return; }
    sb.rpc("my_account").then(function (res) {
      var a = res && res.data;
      if (res && res.error) { /* backend not live yet */ body.innerHTML = ""; body.appendChild(el("p", { class: "pg-empty", text: "Your account isn't ready on the server yet. Check back soon." })); return; }
      if (Array.isArray(a)) a = a[0];
      paintAccount(sb, a || {}, body);
    }).catch(function () { body.innerHTML = ""; body.appendChild(el("p", { class: "pg-empty", text: "Couldn't load your account." })); });
  });
}

function paintAccount(sb, a, body) {
  body.innerHTML = "";
  setCard(a.name || "You", a.handle, a.verified);
  var hasDiscord = !!a.has_discord, hasDma = !!a.has_dma, joint = hasDiscord && hasDma;
  var name = a.name || "You", handle = a.handle || "";

  /* avatar header */
  var head = el("div", { class: "ac-head2" });
  head.appendChild(el("div", { class: "ac-avatar", "aria-hidden": "true", text: (name.trim()[0] || "D").toUpperCase() }));
  var idb = el("div", { class: "ac-idblock" });
  var nm = el("div", { class: "ac-idblock__name" });
  nm.appendChild(el("span", { class: "ac-idblock__nm", text: name }));
  if (a.verified) nm.appendChild(el("span", { class: "ac-badge ac-badge--verified", html: TICK_SVG + "<span>Verified</span>" }));
  if (a.cooldown_until) nm.appendChild(el("span", { class: "ac-badge ac-badge--cool", text: "New account" }));
  if (a.restricted) nm.appendChild(el("span", { class: "ac-badge ac-badge--restricted", text: "Restricted" }));
  idb.appendChild(nm);
  if (handle) idb.appendChild(el("span", { class: "ac-idblock__at", text: "@" + handle }));
  idb.appendChild(el("p", { class: "ac-idblock__edit", html: 'Edit public profile, avatar &amp; bio over on <a href="/games/profile/">your profile</a>' }));
  head.appendChild(idb);
  body.appendChild(head);

  /* sign-in methods */
  var c1 = acCard("Sign-in methods");
  c1.appendChild(svcRow({ cls: "dma", title: "DMA Account", sub: hasDma ? "Email & password" : "Not set up yet", on: hasDma, chip: "Active", action: hasDma ? null : "Add", fn: function (e) { addDma(sb, e.currentTarget); } }));
  c1.appendChild(svcRow({ cls: "discord", title: "Discord", sub: hasDiscord ? "Linked" : "Continue with Discord", on: hasDiscord, chip: "Linked", action: hasDiscord ? null : "Link", primary: true, fn: function () { linkDiscord(sb); } }));
  body.appendChild(c1);

  /* access across projects, one DMA Account spans all three (informational) */
  var c2 = acCard("Access across projects");
  c2.appendChild(svcRow({ cls: "craft", title: "AndersCraft", sub: "Sign-ups & realm status", on: true, chip: "Linked" }));
  c2.appendChild(svcRow({ cls: "anyps", title: "AnyPS", sub: "Downloads & licence", on: true, chip: "Linked" }));
  c2.appendChild(svcRow({ cls: "games", title: "Wiki-Chip Dex", sub: "Ratings, reviews & lists", on: true, chip: "Linked" }));
  body.appendChild(c2);

  /* security */
  var c3 = acCard("Security");
  if (hasDma) {
    c3.appendChild(twoFactorBlock(sb));
    c3.appendChild(svcRow({ cls: "key", title: "Password", sub: "Change your account password", action: "Change", fn: function (e) { changePw(sb, e.currentTarget); } }));
  } else {
    c3.appendChild(el("p", { class: "ac-sub", text: "Add a DMA Account (email + password) above to turn on two-factor and manage a password." }));
  }
  body.appendChild(c3);

  /* game libraries, the linking itself lives on /games/steam/ */
  var c4 = acCard("Game libraries");
  c4.appendChild(svcRow({ cls: "steam", title: "Steam", sub: "Show your games & hours on your profile", action: "Link", href: "/games/steam/" }));
  c4.appendChild(svcRow({ cls: "bnet", title: "Battle.net", sub: "Link your Blizzard account", action: "Link", href: "/games/steam/" }));
  body.appendChild(c4);

  /* mobile apps, take your profile with you on Android */
  var SITE_ = window.SITE || {};
  var cApps = acCard("Mobile apps");
  cApps.appendChild(svcRow({ cls: "dma", title: "DMA for Android", sub: "The whole hub on your phone", action: "Get it", href: (SITE_.dmaApp && SITE_.dmaApp.downloadUrl) || "/#hb-getapp" }));
  cApps.appendChild(svcRow({ cls: "ramses", title: "Ramses for Android", sub: "Your own AI assistant, on your phone", action: "Get it", href: (SITE_.ramses && SITE_.ramses.android && SITE_.ramses.android.downloadUrl) || "/ramses/#phone" }));
  body.appendChild(cApps);

  /* profile flair (Verified ✔ is separate and always shown) */
  var choices = el("div", { class: "ac-flair__row" });
  if (hasDiscord) choices.appendChild(flairChip("discord", "Discord", a.flair));
  if (hasDma) choices.appendChild(flairChip("dma", "DMA", a.flair));
  if (joint) choices.appendChild(flairChip("both", "Both", a.flair));
  if (choices.childNodes.length) {
    var c5 = acCard("Profile flair");
    c5.appendChild(el("p", { class: "ac-sub", text: joint ? "You've linked both. Show your Discord flair, your DMA flair, or both." : "The badge shown next to your name. More unlock as you link accounts." }));
    choices.addEventListener("click", function (e) {
      var chip = e.target.closest(".ac-flair__chip"); if (!chip) return;
      choices.querySelectorAll(".ac-flair__chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      saveFlair(sb, chip.dataset.flair);
    });
    c5.appendChild(choices);
    body.appendChild(c5);
  }

  /* actions */
  var sec = el("div", { class: "ac-actions" });
  sec.appendChild(actionBtn("Download my data", function () { downloadMine(a); }));
  var out = actionBtn("Sign out", function () { signOut(sb); });
  out.classList.add("ac-action--danger");
  sec.appendChild(out);
  body.insertBefore(el("p", { class: "ac-msg", id: "ac-home-msg", role: "status" }), body.children[1]);
  body.appendChild(sec);
}

/* a labelled card that service rows (svcRow) drop into */
function acCard(title) {
  var c = el("section", { class: "ac-card2" });
  c.appendChild(el("p", { class: "ac-card2__h", text: title }));
  return c;
}
/* one row: coloured badge, name + sub, and a status chip or a Link/Manage control (button, or <a> when href set) */
function svcRow(o) {
  var row = el("div", { class: "ac-svc" + (o.on ? " is-on" : "") });
  row.appendChild(el("span", { class: "ac-svc__badge ac-svc__badge--" + (o.cls || "x"), "aria-hidden": "true" }));
  var t = el("div", { class: "ac-svc__t" });
  t.appendChild(el("span", { class: "ac-svc__name", text: o.title }));
  if (o.sub) t.appendChild(el("span", { class: "ac-svc__sub", text: o.sub }));
  row.appendChild(t);
  var r = el("div", { class: "ac-svc__r" });
  if (o.on && o.chip) r.appendChild(el("span", { class: "ac-badge ac-badge--verified", html: TICK_SVG + "<span>" + escapeHtml(o.chip) + "</span>" }));
  if (o.href) { var aLink = el("a", { class: "btn ac-svc__btn" + (o.primary ? "" : " ghost"), href: o.href }); aLink.textContent = o.action || "Open"; r.appendChild(aLink); }
  else if (o.action) { var b = el("button", { class: "btn ac-svc__btn" + (o.primary ? "" : " ghost"), type: "button", text: o.action }); b.addEventListener("click", o.fn); r.appendChild(b); }
  row.appendChild(r);
  return row;
}
function flairChip(value, label, current) { return el("button", { class: "ac-flair__chip", type: "button", "data-flair": value, "aria-pressed": current === value ? "true" : "false", text: label }); }
function actionBtn(label, fn) { var b = el("button", { class: "btn ghost ac-action", type: "button", text: label }); b.addEventListener("click", fn); return b; }

function linkDiscord(sb) {
  var m = document.getElementById("ac-home-msg");
  if (!sb.auth.linkIdentity) { startDiscord(); return; }
  sb.auth.linkIdentity({ provider: "discord", options: { redirectTo: location.origin + "/account/?linked=discord", scopes: "identify guilds.members.read" } })
    .then(function (res) { if (res && res.error) say(m, "Couldn't start linking. Turn on manual linking, or try again.", "err"); })
    .catch(function () { say(m, "Linking is being set up. Check back soon.", "info"); });
}
/* a small form that opens under the row it belongs to; press the row's button again to close it */
function inlineForm(btn, fields, label, go) {
  var row = btn.closest(".ac-svc"), old = row.nextElementSibling;
  if (old && old.classList.contains("ac-inline")) { old.remove(); btn.setAttribute("aria-expanded", "false"); return; }
  var f = el("form", { class: "ac-inline ac-fields", novalidate: "" }), m = el("p", { class: "ac-msg", role: "status" }), b = el("button", { class: "btn", type: "submit", text: label });
  fields.forEach(function (x) { f.appendChild(x); }); f.appendChild(m); f.appendChild(b);
  f.addEventListener("submit", function (e) { e.preventDefault(); if (!busy) go(m, b, f); });
  row.parentNode.insertBefore(f, row.nextSibling); btn.setAttribute("aria-expanded", "true"); f.querySelector("input").focus();
}
function addDma(sb, btn) {
  inlineForm(btn, [field("ac-add-email", "Email", "email", "you@example.com", { autocomplete: "email" }), pwField("ac-add-pw", "Password", "at least 8 characters", "new-password")], "Add this login", function (m, b, f) {
    var email = val("ac-add-email").trim(), pw = val("ac-add-pw"), issues = pwIssues(pw);
    if (!validEmail(email)) { say(m, "That email doesn't look right.", "warn"); return; }
    if (issues.length) { say(m, "Password needs " + issues.join(" and ") + ".", "warn"); return; }
    lock(b, true, "Adding…");
    sb.auth.updateUser({ email: email, password: pw }).then(function (res) {
      lock(b, false);
      if (res && res.error) say(m, res.error.message || "Couldn't add the login.", "err");
      else say(m, "Check your email to confirm the new address, then you can sign in with it too.", "ok");
    }).catch(function () { lock(b, false); say(m, "Couldn't add the login. Try again.", "err"); });
  });
}
function changePw(sb, btn) {
  inlineForm(btn, [pwField("ac-new-pw", "New password", "at least 8 characters", "new-password")], "Save new password", function (m, b, f) {
    var pw = val("ac-new-pw"), issues = pwIssues(pw);
    if (issues.length) { say(m, "Password needs " + issues.join(" and ") + ".", "warn"); return; }
    lock(b, true, "Saving…");
    sb.auth.updateUser({ password: pw }).then(function (res) {
      lock(b, false);
      if (res && res.error) say(m, res.error.message || "Couldn't change the password.", "err");
      else { f.querySelector("input").value = ""; say(m, "Password updated.", "ok"); }
    }).catch(function () { lock(b, false); say(m, "Couldn't change the password. Try again.", "err"); });
  });
}
/* everything the site can show you about yourself: the account as the server returns it, and this device's own site settings.
   Sign-in tokens are left out on purpose. */
function downloadMine(a) {
  var here = {};
  try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^(site|hub)\./.test(k) && !/token|secret|auth|key/i.test(k)) here[k] = localStorage.getItem(k); } } catch (e) {}
  var url = URL.createObjectURL(new Blob([JSON.stringify({ saved: new Date().toISOString(), account: a, this_device: here }, null, 2)], { type: "application/json" }));
  var link = el("a", { href: url, download: "dma-account.json" }); document.body.appendChild(link); link.click(); link.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  toast("Saved your account details and this device's site settings.", "ok");
}
function saveFlair(sb, choice) {
  var m = document.getElementById("ac-home-msg");
  sb.rpc("set_my_flair", { p_choice: choice }).then(function (res) {
    if (res && res.error) say(m, "Couldn't save your flair. Try again.", "err");
    else { say(m, "Flair updated.", "ok"); try { if (window.Site && Site.emit) Site.emit("profile:changed"); } catch (e) {} }
  }).catch(function () { say(m, "Couldn't save your flair. Try again.", "err"); });
}
function signOut(sb) {
  sb.auth.signOut().then(function () { try { if (AUTH_LS) localStorage.removeItem(AUTH_LS); } catch (e) {} toast("Signed out.", "info"); boot(); })
    .catch(function () { boot(); });
}

/* ---------- two-factor: manage (enroll / disable) ---------- */
function twoFactorBlock(sb) {
  var box = el("div", { class: "ac-2fa" });
  box.appendChild(el("h3", { text: "Two-factor authentication" }));
  box.appendChild(el("p", { class: "ac-sub", text: "Add a second step at sign-in with an authenticator app (Google Authenticator, Authy, 1Password…)." }));
  var slot = el("div", { class: "ac-2fa__slot" }); box.appendChild(slot);
  var msg = el("p", { class: "ac-msg", role: "status" }); box.appendChild(msg);
  function refresh() {
    slot.innerHTML = ""; slot.appendChild(el("p", { class: "ac-sub", text: "Checking…" }));
    if (!sb.auth.mfa || !sb.auth.mfa.listFactors) { slot.innerHTML = ""; slot.appendChild(el("p", { class: "ac-sub", text: "Two-factor isn't available on the server yet." })); return; }
    sb.auth.mfa.listFactors().then(function (r) {
      var tf = (r && r.data && r.data.totp) || [];
      var on = tf.filter(function (x) { return x.status === "verified"; });
      slot.innerHTML = "";
      if (on.length) {
        slot.appendChild(el("p", { class: "ac-2fa__on", html: TICK_SVG + "<span>Two-factor is <strong>on</strong>.</span>" }));
        var off = el("button", { class: "btn ghost ac-action ac-action--danger", type: "button", text: "Turn off two-factor" });
        off.addEventListener("click", function () {
          if (!off.dataset.sure) { off.dataset.sure = "1"; off.textContent = "Yes, turn it off"; say(msg, "You'd sign in with just your password. Press again to turn it off.", "warn"); setTimeout(function () { if (off.isConnected) { delete off.dataset.sure; off.textContent = "Turn off two-factor"; } }, 6000); return; }
          say(msg, "Turning off…");
          sb.auth.mfa.unenroll({ factorId: on[0].id }).then(function (res) {
            if (res.error) say(msg, (res.error.message || "Couldn't turn it off") + ". Sign in again with a code first, then retry.", "err");
            else { say(msg, "Two-factor turned off.", "ok"); refresh(); }
          }).catch(function () { say(msg, "Couldn't turn it off. Try again.", "err"); });
        });
        slot.appendChild(off);
      } else {
        var start = el("button", { class: "btn ac-action", type: "button", text: "Turn on two-factor" });
        start.addEventListener("click", function () { startEnroll(sb, slot, msg, refresh, tf); });
        slot.appendChild(start);
      }
    }).catch(function () { slot.innerHTML = ""; slot.appendChild(el("p", { class: "ac-sub", text: "Couldn't check your two-factor status." })); });
  }
  refresh();
  return box;
}
function startEnroll(sb, slot, msg, refresh, existing) {
  say(msg, "Setting up…");
  (existing || []).filter(function (x) { return x.status !== "verified"; }).forEach(function (x) { try { sb.auth.mfa.unenroll({ factorId: x.id }); } catch (e) {} });
  sb.auth.mfa.enroll({ factorType: "totp", friendlyName: "Authenticator " + Date.now() }).then(function (r) {
    if (r.error) { say(msg, r.error.message || "Couldn't start setup, make sure two-factor is enabled on the server.", "err"); return; }
    say(msg, "");
    var d = r.data, fid = d.id, totp = d.totp || {};
    slot.innerHTML = "";
    var step = el("div", { class: "ac-2fa__enroll" });
    step.appendChild(el("p", { class: "ac-sub", text: "1. Scan this in your authenticator app, or type the key by hand." }));
    var qr = el("div", { class: "ac-2fa__qr" });
    if (totp.qr_code) { if (/^\s*<svg/i.test(totp.qr_code)) qr.innerHTML = totp.qr_code; else { var img = el("img", { alt: "Two-factor QR code" }); img.src = totp.qr_code; qr.appendChild(img); } }
    step.appendChild(qr);
    if (totp.secret) step.appendChild(el("p", { class: "ac-2fa__key", html: "Key: <code>" + escapeHtml(totp.secret) + "</code>" }));
    step.appendChild(el("p", { class: "ac-sub", text: "2. Enter the 6-digit code it shows." }));
    var row = el("div", { class: "ac-2fa__verify" });
    var inp = el("input", { class: "ac-input ac-codein", type: "text", inputmode: "numeric", autocomplete: "one-time-code", maxlength: "7", placeholder: "123456" });
    var go = el("button", { class: "btn", type: "button", text: "Verify" });
    row.appendChild(inp); row.appendChild(go); step.appendChild(row);
    var cancel = el("button", { class: "ac-link", type: "button", text: "Cancel" });
    cancel.addEventListener("click", function () { try { sb.auth.mfa.unenroll({ factorId: fid }); } catch (e) {} refresh(); });
    step.appendChild(cancel);
    slot.appendChild(step);
    try { inp.focus(); } catch (e) {}
    go.addEventListener("click", function () {
      var code = (inp.value || "").replace(/\s+/g, "");
      if (!/^\d{6}$/.test(code)) { say(msg, "Enter the 6-digit code.", "warn"); return; }
      go.disabled = true; say(msg, "Verifying…");
      sb.auth.mfa.challenge({ factorId: fid }).then(function (ch) {
        if (ch.error) { go.disabled = false; say(msg, "Couldn't verify. Try again.", "err"); return; }
        sb.auth.mfa.verify({ factorId: fid, challengeId: ch.data.id, code: code }).then(function (v) {
          go.disabled = false;
          if (v.error) { say(msg, "That code didn't match. Enter the current one.", "err"); return; }
          say(msg, "Two-factor is on.", "ok");
          try { if (window.Site && Site.sfx) Site.sfx("win"); } catch (e) {}
          refresh();
        }).catch(function () { go.disabled = false; say(msg, "Couldn't verify. Try again.", "err"); });
      }).catch(function () { go.disabled = false; say(msg, "Couldn't verify. Try again.", "err"); });
    });
  }).catch(function () { say(msg, "Couldn't start setup. Try again.", "err"); });
}

/* ---------- boot + return-link handling ---------- */
function boot() {
  if (!feat("accounts")) { renderComingSoon(); return; }
  var q = new URLSearchParams(location.search);

  /* Email links (reset, confirm) come back with the sign-in in the URL: #access_token=… (or ?code=…), or
     #error_code=otp_expired when the link is stale. The Supabase client must read that BEFORE the address is
     tidied; stripping it first is what left reset-link visitors with "Auth session missing" on save. */
  var hp = new URLSearchParams((location.hash || "").replace(/^#/, ""));
  var linkErr = hp.get("error_description") || q.get("error_description") || "";
  var fromLink = hp.has("access_token") || q.has("code") || !!linkErr;
  if (q.has("reset")) {
    if (linkErr) { stripQuery(); renderResetForm(linkErr); return; }
    supa().then(function (sb) { return sb ? sb.auth.getSession() : null; })
      .then(function () { stripQuery(); renderResetForm(); }, function () { stripQuery(); renderResetForm(); });
    return;
  }
  if (fromLink && !linkErr) {               /* let the client pick up the session from a confirm link, then carry on */
    supa().then(function (sb) { return sb ? sb.auth.getSession() : null; })
      .then(function () { bootRest(q); }, function () { bootRest(q); });
    return;
  }
  bootRest(q);
}
function bootRest(q) {
  if (q.has("confirmed")) { toast("Email confirmed, you're Verified. Welcome aboard!", "ok"); try { if (window.Site && Site.sfx) Site.sfx("win"); } catch (e) {} stripQuery(); }
  if (q.has("linked")) { stripQuery(); verifyAfterLink(); return; }

  if (hasSession()) renderAccount();
  else renderSignedOut();
}
function stripQuery() { try { history.replaceState(null, "", location.pathname); } catch (e) {} }   /* drops ?query and #hash */

/* after linkIdentity returns, verify-member needs the provider_token to set discord_member (same as a Discord sign-in) */
function verifyAfterLink() {
  renderAccount();
  supa().then(function (sb) {
    if (!sb) return;
    sb.auth.getSession().then(function (res) {
      var s = res && res.data && res.data.session;
      var tok = s && s.provider_token;
      if (!tok) return;
      sb.functions.invoke("verify-member", { body: { provider_token: tok } }).then(function () { renderAccount(); }).catch(function () {});
    }).catch(function () {});
  });
}

if (window.Site && Site.ready) Site.ready(boot, "account");
else boot();
