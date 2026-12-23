/* pages/games.profile.js: member profiles (/games/profile/?u=<handle>). Prefix pf-.
 * Anyone can view a profile. Its owner can customise nearly all of it: username, picture, motto (+ colour), a banner
 * (preset or uploaded), accent colour, avatar frame, name style, pronouns, a status, "now playing", an About box,
 * gamer tags, a 6-game showcase, which sections show, a pinned badge and whether the guestbook is open.
 * Saving goes through the database functions update_my_profile and update_my_profile_extras, which check every field.
 * Badges and the level are worked out here from the public counts, so nobody can fake them.
 */
import { sb, $, el, me, onAuth, loadMe, authPill, subnav, signIn, avatar, colorClass, COLORS, memberSince, ago, profileUrl, ownerTag, adminTag, share, sfx, toast, SB_URL,
  consoleChip, platformLink, gameUrl, compareUrl, ACCENTS, accentOf, BACKLOG, BACKLOG_LABEL, raUserUrl, FAMILY, familyOf, platformName, INVITE, titleSearch , reportBtn , hasSearchKey , statsChanged , opps , plainText , steamRow, steamCard, bnetRow, glyph, ui, isDown } from "./games.common.js?v=40";

const params = new URLSearchParams(location.search);
const wanted = (params.get("u") || "").slice(0, 40);
const root = $("pf-root");
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const fmt = (n) => Number(n || 0).toLocaleString();

/* ---------------- customisation choices (the database accepts exactly these keys) ---------------- */
const BANNERS = [
  ["maroon", "Maroon"], ["sunset", "Sunset"], ["ocean", "Ocean"], ["forest", "Forest"], ["grape", "Grape"], ["ember", "Ember"],
  ["midnight", "Midnight"], ["aurora", "Aurora"], ["synthwave", "Synthwave"], ["grid", "Retro grid"], ["stars", "Starfield"],
  ["circuit", "Circuit"], ["carbon", "Carbon"], ["candy", "Candy"], ["gold", "Gold rush"], ["mono", "Mono"],
];
const FRAMES = [["none", "None"], ["ring", "Ring"], ["double", "Double"], ["glow", "Glow"], ["gold", "Gold"], ["neon", "Neon"],
  ["rainbow", "Rainbow"], ["pixel", "Pixel"], ["flame", "Flame"], ["ice", "Ice"], ["chip", "Chip"]];
const NAME_FX = [["plain", "Plain"], ["glow", "Glow"], ["shine", "Shine"], ["rainbow", "Rainbow"], ["pixel", "Pixel"], ["outline", "Outline"]];
/* exclusives: Admins (Discord Admin role) get the adm- set, the site owner gets both sets (the database checks) */
const X_ADMIN = { banners: [["adm-crimson", "Crimson ops"], ["adm-alert", "Red alert"], ["adm-shield", "Shield wall"]],
  frames: [["adm-shield", "Shield"], ["adm-pulse", "Pulse"]], fx: [["adm-alert", "Alert"], ["adm-stamp", "Stamped"]], page: [["adm-scan", "Scanlines"]] };
const X_OWNER = { banners: [["own-throne", "Throne room"], ["own-cosmos", "Cosmos"], ["own-royale", "Royale"]],
  frames: [["own-crown", "Crown"], ["own-halo", "Halo"]], fx: [["own-royal", "Royal"], ["own-holo", "Holo"]], page: [["own-embers", "Embers"], ["own-stars", "Starfall"], ["own-aurora", "Aurora"]] };
/* earned looks (round 31): unlocked through the rewards bank, worn from the Rewards card; the database checks */
const X_REWARD = { banners: [["rw-dma", "Slate Circuit"], ["rw-discord", "Blurple Wave"], ["rw-quill", "Ink & Quill"], ["rw-tide", "High Tide"]],
  frames: [["rw-dma", "Slate ring"], ["rw-discord", "Blurple ring"], ["rw-laurel", "Laurel"], ["rw-heart", "Heartbeat"], ["rw-platinum", "Platinum"]],
  fx: [["rw-ember", "Ember"], ["rw-gilded", "Gilded"]] };
const ALL_BANNERS = [...BANNERS, ...X_ADMIN.banners, ...X_OWNER.banners, ...X_REWARD.banners];
const ALL_FRAMES = [...FRAMES, ...X_ADMIN.frames, ...X_OWNER.frames, ...X_REWARD.frames];
const ALL_FX = [...NAME_FX, ...X_ADMIN.fx, ...X_OWNER.fx, ...X_REWARD.fx];
const PAGE_FX = [["none", "None"], ...X_ADMIN.page, ...X_OWNER.page];

/* ---- member page themes (round 35): colour the whole profile page for every visitor ---- */
const THEMES = [
  ["haven", "Haven", { bg: "#040605", bg2: "#0b1a14", card: "#0c110f", accent: "#36d39a", accent2: "#e3b54a", pattern: "dots", glow: true }],
  ["crimson", "Crimson", { bg: "#0a0405", bg2: "#2a0a10", card: "#150a0c", accent: "#ff4d5e", accent2: "#f5c542", pattern: "none", glow: true }],
  ["abyss", "Abyss", { bg: "#03060d", bg2: "#0a1a33", card: "#0a1020", accent: "#4b9bff", accent2: "#9fd3ff", pattern: "waves", glow: true }],
  ["synth", "Synthwave", { bg: "#0b0414", bg2: "#2b0a3d", card: "#160b24", accent: "#ff4fd8", accent2: "#46e0ff", pattern: "grid", glow: true }],
  ["sakura", "Sakura", { bg: "#140a10", bg2: "#3a1a2a", card: "#1e1118", accent: "#ff8fc2", accent2: "#ffe0ec", pattern: "stars", glow: false }],
  ["ember", "Ember", { bg: "#0d0704", bg2: "#3a1606", card: "#1a0f08", accent: "#ff8a2b", accent2: "#ffd166", pattern: "none", glow: true }],
  ["frost", "Frost", { bg: "#060b10", bg2: "#10283a", card: "#0d1720", accent: "#8fe3ff", accent2: "#e8f6ff", pattern: "hex", glow: false }],
  ["royal", "Royal", { bg: "#07050f", bg2: "#1d1240", card: "#120d24", accent: "#a374ff", accent2: "#f5c542", pattern: "stars", glow: true }],
  ["mono", "Mono", { bg: "#070707", bg2: "#1c1c1c", card: "#121212", accent: "#e6e6e6", accent2: "#9a9a9a", pattern: "scan", glow: false }],
  ["daylight", "Daylight", { bg: "#eef1ec", bg2: "#dfeae3", card: "#ffffff", accent: "#0b7a52", accent2: "#8a6410", pattern: "none", glow: false }],
];
const T_PATTERNS = [["none", "None"], ["dots", "Dots"], ["grid", "Grid"], ["stars", "Stars"], ["scan", "Scanlines"], ["waves", "Waves"], ["hex", "Lattice"]];
const HEX = /^#[0-9a-f]{6}$/i;
const lum = (h) => { const c = [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const rgba = (h, a) => "rgba(" + [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(",") + "," + a + ")";
/* a stored theme (preset name + any custom values) filled out to every colour */
function fullTheme(t) {
  if (!t || typeof t !== "object") return null;
  const base = (THEMES.find(([k]) => k === t.preset) || THEMES[0])[2];
  const o = Object.assign({}, base);
  for (const k of ["bg", "bg2", "card", "accent", "accent2", "text"]) if (HEX.test(t[k] || "")) o[k] = t[k];
  if (T_PATTERNS.some(([k]) => k === t.pattern)) o.pattern = t.pattern;
  if (typeof t.glow === "boolean") o.glow = t.glow;
  o.alpha = typeof t.card_alpha === "number" ? Math.min(1, Math.max(0.4, t.card_alpha)) : 0.86;
  o.img = typeof t.bg_image === "string" && t.bg_image.startsWith(BANNER_OK) ? t.bg_image : "";
  return o;
}
function applyTheme(t) {
  const b = document.body;
  document.querySelectorAll(".pt-layer").forEach((x) => x.remove());
  b.classList.remove("pt-on", "pt-glow");
  ["--pt-bg", "--pt-bg2", "--pt-card", "--pt-cardc", "--pt-acc", "--pt-acc2", "--pt-on", "--pt-text", "--pt-muted", "--pt-img"].forEach((v) => b.style.removeProperty(v));
  const o = fullTheme(t); if (!o) return;
  const light = lum(o.card) > 0.4;
  const text = o.text || (light ? "#121a16" : "#eef2ef");
  const set = (k, v) => b.style.setProperty(k, v);
  set("--pt-bg", o.bg); set("--pt-bg2", o.bg2); set("--pt-card", o.card); set("--pt-cardc", rgba(o.card, o.alpha));
  set("--pt-acc", o.accent); set("--pt-acc2", o.accent2); set("--pt-on", lum(o.accent) > 0.35 ? "#08100c" : "#ffffff");
  set("--pt-text", text); set("--pt-muted", lum(text) > 0.4 ? "color-mix(in srgb," + text + " 66%," + o.card + ")" : "color-mix(in srgb," + text + " 72%," + o.card + ")");
  if (o.img) set("--pt-img", "linear-gradient(180deg," + rgba(o.bg, 0.55) + "," + rgba(o.bg, 0.86) + "),url('" + o.img.replace(/'/g, "%27") + "')");
  b.classList.add("pt-on"); if (o.glow) b.classList.add("pt-glow");
  if (o.glow) b.prepend(el("div", { class: "pt-layer pt-layer--glow", "aria-hidden": "true" }));
  if (o.pattern && o.pattern !== "none") b.prepend(el("div", { class: "pt-layer pt-pat--" + o.pattern, "aria-hidden": "true" }));
}
const ACCENT_NAMES = { maroon: "Maroon", white: "White", gray: "Gray", red: "Red", orange: "Orange", gold: "Gold", yellow: "Yellow", green: "Green", teal: "Teal", blue: "Blue", purple: "Purple", pink: "Pink" };
const STATUS_EMOJI = ["🎮", "🔥", "🏆", "😴", "💀", "🎧", "🍿", "🧠", "😤", "🥳", "📺", "🛠️", "🌙", "☕", "❤️", "👾"];
const SECTIONS = [["now", "Now playing"], ["stats", "Stats"], ["links", "Gamer tags"], ["showcase", "Showcase"], ["badges", "Badges"],
  ["backlog", "Backlog (also hides it from everyone)"], ["hearts", "Hearted games"], ["wall", "Guestbook (also hides it from everyone)"], ["reviews", "Recent reviews"], ["posts", "Recent forum posts"]];
/* gamer tags: [key, label, link builder or null (copy instead)] */
const at = (v) => String(v).replace(/^@/, "");
const LINKS = [
  ["twitch", "Twitch", (v) => "https://www.twitch.tv/" + encodeURIComponent(at(v))],
  ["youtube", "YouTube", (v) => "https://www.youtube.com/@" + encodeURIComponent(at(v))],
  ["steam", "Steam", (v) => /^\d{17}$/.test(v) ? "https://steamcommunity.com/profiles/" + v : "https://steamcommunity.com/id/" + encodeURIComponent(v)],
  ["psn", "PSN", (v) => "https://psnprofiles.com/" + encodeURIComponent(v)],
  ["xbox", "Xbox", (v) => "https://account.xbox.com/en-us/profile?gamertag=" + encodeURIComponent(v)],
  ["switch", "Switch friend code", null],
  ["ra", "RetroAchievements", (v) => raUserUrl(v)],
  ["epic", "Epic Games", null],
  ["battlenet", "Battle.net", null],
  ["tiktok", "TikTok", (v) => "https://www.tiktok.com/@" + encodeURIComponent(at(v))],
  ["x", "X", (v) => "https://x.com/" + encodeURIComponent(at(v))],
  ["bluesky", "Bluesky", (v) => "https://bsky.app/profile/" + encodeURIComponent(at(v))],
  ["instagram", "Instagram", (v) => "https://www.instagram.com/" + encodeURIComponent(at(v))],
];
const BANNER_OK = SB_URL + "/storage/v1/object/public/banners/";

/* ---------------- level: experience from everything a member does ---------------- */
const TITLES = ["Newcomer", "Player", "Challenger", "Regular", "Veteran", "Elite", "Master", "Grandmaster", "Legend", "Mythic"];
function levelOf(p) {
  const bl = p.backlog || {};
  const xp = (p.votes || 0) * 10 + (p.reviews || 0) * 40 + (p.posts || 0) * 25 + (p.comments || 0) * 8 + (p.hearts || 0) * 3
    + (p.helpful_received || 0) * 15 + (p.trophies || 0) * 20 + (bl.beaten || 0) * 12 + (p.wall_notes || 0) * 2;
  const lvl = Math.floor(Math.sqrt(xp / 60)) + 1;
  const from = 60 * (lvl - 1) ** 2, to = 60 * lvl ** 2;
  return { xp, lvl, title: TITLES[Math.min(TITLES.length - 1, Math.floor((lvl - 1) / 4))], pct: Math.round(((xp - from) / (to - from)) * 100), next: to - xp };
}

/* ---------------- badges: [key, icon, name, how to earn, test] ---------------- */
const BADGES = [
  ["owner", "👑", "Site Owner", "runs Wiki-Chip Dex", (p) => p.is_owner],
  ["admin", "🛡️", "Admin", "an admin on the Discord server", (p) => p.is_staff],
  ["podium", "🥇", "Podium", "top 3 on the voter leaderboard", (p, x) => x.rank > 0 && x.rank <= 3],
  ["founder", "🌱", "Founding Member", "joined in Wiki-Chip Dex's first year", (p) => p.member_since && new Date(p.member_since) < new Date("2027-01-01")],
  ["veteran", "🎖️", "Veteran", "a member for over a year", (p) => p.member_since && Date.now() - new Date(p.member_since) > 365 * 864e5],
  ["first-vote", "🗳️", "First Vote", "rated a game", (p) => p.votes >= 1],
  ["rater", "📊", "Rater", "10 ratings", (p) => p.votes >= 10],
  ["critic", "🎯", "Critic", "50 ratings", (p) => p.votes >= 50],
  ["centurion", "💯", "Centurion", "100 ratings", (p) => p.votes >= 100],
  ["archivist", "📚", "Archivist", "500 ratings", (p) => p.votes >= 500],
  ["legend", "🌟", "Living Legend", "1,000 ratings", (p) => p.votes >= 1000],
  ["wordsmith", "✍️", "Wordsmith", "wrote a review", (p) => p.reviews >= 1],
  ["reviewer", "📝", "Reviewer", "10 reviews", (p) => p.reviews >= 10],
  ["columnist", "📰", "Columnist", "50 reviews", (p) => p.reviews >= 50],
  ["trusted", "🤝", "Trusted Voice", "10 helpful votes on their reviews", (p) => p.helpful_received >= 10],
  ["crowd", "🎭", "Crowd Pleaser", "50 reactions on their reviews", (p) => p.reactions_received >= 50],
  ["speaker", "📣", "Speaker", "started a forum thread", (p) => p.posts >= 1],
  ["regular", "🍻", "Regular", "25 forum threads", (p) => p.posts >= 25],
  ["chatter", "💬", "Chatterbox", "50 forum comments", (p) => p.comments >= 50],
  ["collector", "❤️", "Collector", "hearted 10 games", (p) => p.hearts >= 10],
  ["hoarder", "💎", "Hoarder", "hearted 50 games", (p) => p.hearts >= 50],
  ["explorer", "🧭", "Explorer", "rated games on 5 platforms", (p) => p.platforms_rated >= 5],
  ["globe", "🌍", "Globetrotter", "rated games on 15 platforms", (p) => p.platforms_rated >= 15],
  ["finisher", "🏁", "Finisher", "beat 10 backlog games", (p) => (p.backlog || {}).beaten >= 10],
  ["completionist", "🏆", "Completionist", "beat 50 backlog games", (p) => (p.backlog || {}).beaten >= 50],
  ["hype", "🚀", "Hype Machine", "20 five-out-of-five ratings", (p) => p.fives >= 20],
  ["tough", "🧊", "Tough Crowd", "10 zero-out-of-five ratings", (p) => p.zeros >= 10],
  ["trophy", "🏅", "Trophy Hunter", "10 site trophies", (p) => p.trophies >= 10],
  ["trophy-master", "🎇", "Trophy Master", "30 site trophies", (p) => p.trophies >= 30],
  ["popular", "📖", "Popular", "10 guestbook notes", (p) => p.wall_notes >= 10],
];
const earned = (p, x) => BADGES.filter((b) => { try { return !!b[4](p, x); } catch (e) { return false; } });

function notice(title, body, ...extra) {
  if (sideNow) { sideNow.remove(); side2Now.remove(); sideNow = side2Now = null; }
  root.replaceChildren(el("section", { class: "pf-card pf-notice" }, el("h2", { text: title }), body ? el("p", { text: body }) : null, ...extra));
}
const isHidden = (p, k) => Array.isArray(p.hidden_sections) && p.hidden_sections.includes(k);
const bannerStyle = (b) => typeof b === "string" && b.startsWith(BANNER_OK) ? { cls: "pf-ban pf-ban--img", style: "--ban:url('" + b.replace(/'/g, "%27") + "')" } : { cls: "pf-ban pf-ban--" + (ALL_BANNERS.some(([k]) => k === b) ? b : "maroon"), style: null };
function avatarFramed(url, name, size, frame) {
  return el("span", { class: "pf-avw pf-frame--" + (ALL_FRAMES.some(([k]) => k === frame) ? frame : "none"), style: "--s:" + size + "px" }, avatar(url, name, size, "pf-av"));
}
const nameFx = (fx) => "pf-fx pf-fx--" + (ALL_FX.some(([k]) => k === fx) ? fx : "plain");

/* one card section; owners see hidden sections with a note */
function section(p, mine, key, title, ...kids) {
  if (key && isHidden(p, key) && !mine) return null;
  return el("section", { class: "pf-card pf-sec pf-sec--" + (key || "x") },
    el("h2", { class: "gm-head pf-h" }, el("span", { ui: title }), key && isHidden(p, key) ? el("span", { class: "pf-hiddenTag", text: "Hidden from visitors" }) : null), ...kids);
}

/* ---------------- render ---------------- */
async function render() {
  authPill($("gm-auth"), { okTail: "." });
  const handle = wanted || (me.ready && me.profile && me.profile.handle) || "";
  if (!handle) {
    if (!me.user) return notice("Your profile", "Sign in with Discord to set up your profile: a banner, colours, a picture frame, your showcase games, a backlog, gamer tags and a guestbook.",
      el("button", { class: "btn gm-btn", type: "button", onclick: signIn, text: "Sign in with Discord" }));
    return notice("Profiles are almost here", "Custom profiles switch on as soon as the site's database update goes in. Check back soon.");
  }
  if (!wanted) history.replaceState(null, "", profileUrl(handle));
  if (sideNow) { sideNow.remove(); side2Now.remove(); sideNow = side2Now = null; }
  root.replaceChildren(el("p", { class: "gm-empty", text: "Loading profile…" }));
  applyTheme(null);
  const themeQ = sb.rpc("profile_theme", { p_handle: handle }).then((r) => r.error ? null : r.data, () => null);
  const [{ data: p, error }, top] = await Promise.all([
    sb.from("member_profiles").select("*").eq("handle", handle).maybeSingle(),
    sb.from("voter_stats").select("handle").order("votes", { ascending: false }).limit(3)]);
  if (error && isDown()) return notice("Profiles can't load right now", "The database didn't answer. Give it a moment and press Try again above.");
  if (error) return notice("Profiles are almost here", "Custom profiles switch on as soon as the site's database update goes in. Check back soon.");
  if (!p) {
    // a handle the member has since replaced forwards to their current one (round 32)
    const fwd = await sb.rpc("resolve_handle", { p_handle: handle }).then((r) => r.data, () => null);
    if (fwd && typeof fwd === "string" && fwd !== handle) { location.replace(profileUrl(fwd) + location.hash); return; }
    notice("No one here", "That profile doesn't exist, or the member isn't around any more.", el("a", { class: "linkbtn", href: "/games/", text: "Back to Wiki-Chip Dex" })); adminPanel(handle); return; }
  const mine = !!(me.profile && me.profile.handle === p.handle);
  authPill($("gm-auth"), mine ? { hub: true } : { okTail: "." });     // your own profile: just the shortcut buttons
  const plus = "banner" in p;      // round 15 is in
  const rank = ((top.data || []).findIndex((x) => x.handle === p.handle)) + 1;
  const ctx = { rank };
  const badges = earned(p, ctx);
  const lv = levelOf(p);
  document.title = p.name + " — Wiki-Chip Dex";
  root.style.setProperty("--acc", accentOf(p.accent));
  pageTheme = await themeQ; applyTheme(pageTheme);
  document.querySelectorAll(".pf-pagefx").forEach((x) => x.remove());
  if (p.page_fx && p.page_fx !== "none" && PAGE_FX.some(([k]) => k === p.page_fx)) document.body.append(el("div", { class: "pf-pagefx pf-pagefx--" + p.page_fx, "aria-hidden": "true" }));

  /* ---- hero ---- */
  const ban = bannerStyle(p.banner);
  const pinned = p.pinned_badge && badges.find((b) => b[0] === p.pinned_badge);
  const status = (p.status_emoji || p.status_text) && !isHidden(p, "now")
    ? el("p", { class: "pf-status" }, p.status_emoji ? el("span", { class: "pf-status__e", "aria-hidden": "true", text: p.status_emoji }) : null, el("span", { text: p.status_text || "" })) : null;
  const head = el("section", { class: "pf-card pf-hero" },
    el("div", { class: ban.cls, style: ban.style, "aria-hidden": "true" }, el("span", { class: "pf-ban__lvl", text: "LV " + lv.lvl })),
    el("div", { class: "pf-hero__body" },
      avatarFramed(p.avatar, p.name, 120, p.frame),
      el("div", { class: "pf-id" },
        el("h1", { class: "pf-name" }, el("span", { class: nameFx(p.name_fx), "data-text": p.name, text: p.name }),
          pinned ? el("span", { class: "pf-pin", title: pinned[2] + ": " + pinned[3] }, glyph(pinned[1])) : null),
        el("div", { class: "pf-tags" },
          p.is_owner ? ownerTag() : null, p.is_staff ? adminTag() : null, supporterTag(p),
          rank && rank <= 3 ? el("span", { class: "rop-me__medal rop-me__medal--" + ["gold", "silver", "bronze"][rank - 1], title: "Top " + rank + " voter", text: ["1st", "2nd", "3rd"][rank - 1] }) : null,
          p.flair_text ? el("span", { class: "pf-flair" + (p.is_owner ? " pf-flair--own" : ""), text: p.flair_text }) : null,
          p.pronouns ? el("span", { class: "pf-pron", text: p.pronouns }) : null),
        el("p", { class: "pf-sub" }, el("span", { class: "pf-title", text: lv.title }), el("span", { class: "pf-dot", "aria-hidden": "true", text: "·" }),
          el("span", { class: "pf-since", text: "Member since " + memberSince(p.member_since) }))),
      el("div", { class: "pf-actions" },
        el("button", { class: "btn ghost gm-btn pf-share", type: "button", text: "Share", onclick: () => share(profileUrl(p.handle), p.name + " on Wiki-Chip Dex") }),
        mine ? el("button", { class: "btn gm-btn", type: "button", text: "Edit profile", onclick: () => editor(p) }) : followBtn(p),
        mine ? el("a", { class: "btn ghost gm-btn", href: "/games/buddies/", text: "Buddies & messages" }) : null,
        mine ? null : socialBtns(p))),
    (status || p.motto || mine) ? el("div", { class: "pf-hero__say" },
      p.motto ? el("p", { class: "pf-motto " + colorClass(p.motto_color), text: "“" + p.motto + "”" }) : (mine ? el("p", { class: "pf-motto pf-motto--none", text: "No motto yet." }) : null),
      status) : null,
    el("div", { class: "pf-hero__bar" }, followCounts(p, mine),
    el("div", { class: "pf-xp", title: fmt(lv.xp) + " XP · " + fmt(lv.next) + " to level " + (lv.lvl + 1) },
      el("span", { class: "pf-xp__l", text: "Level " + lv.lvl }),
      el("span", { class: "pf-xp__bar" }, el("span", { class: "pf-xp__fill", style: "width:" + lv.pct + "%" })),
      el("span", { class: "pf-xp__n", text: fmt(lv.xp) + " XP" }))));

  /* ---- stats ---- */
  const stat = (n, label, title) => n == null ? null : el("li", { title: title || null }, el("b", { text: fmt(n) }), el("span", { text: label }));
  const statsBox = section(p, mine, "stats", "Stats", el("ul", { class: "pf-statgrid" },
    stat(p.votes, "ratings"), stat(p.reviews, "reviews"), stat(p.posts, "forum threads"), stat(p.comments, "comments"),
    stat(p.hearts, "hearted"), stat(p.trophies, "trophies", "Site trophies earned"), stat(p.helpful_received, "found helpful", "Helpful votes on their reviews"),
    stat(p.platforms_rated, "platforms rated"), stat(p.fives, "perfect 5s"), stat(badges.length, "badges")));

  /* ---- now playing + about + gamer tags ---- */
  const np = p.now_playing && !isHidden(p, "now") ? p.now_playing : (mine && p.now_playing ? p.now_playing : null);
  const nowBox = np ? section(p, mine, "now", "Now playing",
    el("a", { class: "pf-now", href: gameUrl(np.id), "data-f": familyOf(np.console), style: "--fc:" + (FAMILY[familyOf(np.console)] || {}).color },
      el("span", { class: "pf-now__pulse", "aria-hidden": "true" }), el("span", { class: "pf-now__t", text: np.title }),
      el("span", { class: "pf-now__c", text: platformName(np.console) }))) : null;
  const links = Object.entries(p.links || {}).filter(([, v]) => v);
  const linkBox = links.length ? section(p, mine, "links", "Gamer tags", el("div", { class: "pf-links" }, ...LINKS.filter(([k]) => p.links[k]).map(([k, label, url]) => {
    const v = p.links[k];
    return url ? el("a", { class: "pf-link pf-link--" + k, href: url(v), target: "_blank", rel: "noopener nofollow" }, el("small", { text: label }), el("b", { text: v }))
      : el("button", { class: "pf-link pf-link--" + k, type: "button", title: "Copy", onclick: async () => { try { await navigator.clipboard.writeText(v); toast(label + " copied", "ok"); } catch (e) { prompt(label + ":", v); } } },
        el("small", { text: label + " · copy" }), el("b", { text: v }));
  }))) : null;
  const raBox = p.ra_user ? raCard(p, mine) : null;
  const steamBox = el("div", { class: "pf-steamslot", hidden: true });
  steamRow(p.handle).then((row) => {
    if (row) { steamBox.replaceWith(steamCard(row, mine)); if (mine) sb.functions.invoke("steam-link", { body: { action: "refresh" } }).catch(() => {}); }
    else if (row === null && mine) { steamBox.hidden = false; steamBox.append(el("a", { class: "linkbtn", href: "/games/steam/", text: "Link your Steam account →" })); }
  });
  bnetRow(p.handle).then((b) => {
    if (!b) return;
    const card = el("section", { class: "pf-card pf-sec pf-bnet" }, el("h2", { class: "gm-head pf-h", text: "Battle.net" }),
      el("button", { class: "pf-link pf-link--bnet", type: "button", title: "Copy BattleTag", onclick: async () => { try { await navigator.clipboard.writeText(b.battletag); toast("BattleTag copied", "ok"); } catch (e) {} } },
        el("small", { text: "BattleTag · copy" }), el("b", { text: b.battletag }), el("span", { class: "pf-ra__ok", ui: " ✔ linked" })));
    (document.querySelector(".pf-side") || document.body).append(card);
  });
  const aboutBox = p.bio || mine ? el("section", { class: "pf-card pf-sec pf-sec--about" }, el("h2", { class: "gm-head pf-h", text: "About" }),
    p.bio ? el("div", { class: "pf-bio" }, ...p.bio.split(/\n{2,}/).map((para) => el("p", { text: para })))
      : el("p", { class: "gm-note", text: plus ? "Tell people about yourself in Edit profile → About." : "The About box arrives with the next database update." })) : null;

  /* ---- showcase ---- */
  const favs = Array.isArray(p.favorites) ? p.favorites : [];
  const showGrid = el("ol", { class: "pf-show" });
  const showBox = section(p, mine, "showcase", plus ? "Showcase" : "Favourite games",
    favs.length ? showGrid : el("p", { class: "gm-note", text: mine ? "Pick up to " + (plus ? 6 : 3) + " games in Edit profile → Showcase." : "Nothing in the showcase yet." }));
  if (favs.length) {
    const tile = (g, i, avg) => el("li", { class: "pf-show__i", style: "--fc:" + ((FAMILY[familyOf(g.console)] || {}).color || "#888") },
      el("a", { class: "pf-show__a", href: gameUrl(g.id) },
        el("span", { class: "pf-show__n", text: String(i + 1) }),
        el("span", { class: "pf-show__t", text: g.title }),
        el("span", { class: "pf-show__f" }, consoleChip(g.console), avg != null ? el("span", { class: "pf-show__s", text: Number(avg).toFixed(1) + " / 5" }) : null)));
    showGrid.replaceChildren(...favs.map((g, i) => tile(g, i, null)));
    sb.from("game_scores").select("id,average,votes").in("id", favs.map((g) => g.id)).then(({ data }) => {
      const m = new Map((data || []).filter((x) => x.votes > 0).map((x) => [x.id, x.average]));
      showGrid.replaceChildren(...favs.map((g, i) => tile(g, i, m.get(g.id))));
    }, () => {});
  }

  /* ---- badges ---- */
  const badgeBox = section(p, mine, "badges", "Badges · " + badges.length + " / " + BADGES.length,
    el("ul", { class: "pf-badges" }, ...(mine ? BADGES : badges).map((b) => {
      const got = badges.includes(b);
      return el("li", { class: "pf-badge" + (got ? "" : " is-locked") + (p.pinned_badge === b[0] ? " is-pinned" : ""), title: b[2] + ": " + b[3] + (got ? "" : " (not yet)") },
        el("span", { class: "pf-badge__i", "aria-hidden": "true", ui: b[1] }), el("b", { text: b[2] }), el("small", { text: b[3] }));
    })),
    mine ? el("p", { class: "gm-note", text: "Locked badges are dimmed (only you see those). Pin your favourite next to your name in Edit profile → Look." }) : null);

  /* ---- backlog ---- */
  const blBox = plus ? section(p, mine, "backlog", "Backlog", el("p", { class: "gm-empty", text: "Loading…" })) : null;
  /* ---- hearts ---- */
  const heartBox = section(p, mine, "hearts", "♥ Hearted games", el("p", { class: "gm-empty", text: "Loading…" }));
  /* ---- guestbook ---- */
  const wallBox = plus ? section(p, mine, "wall", "Guestbook", el("p", { class: "gm-empty", text: "Loading…" })) : null;
  /* ---- recent ---- */
  const listsBox = section(p, mine, "lists", "Lists", el("p", { class: "gm-empty", text: "Loading…" }));
  const postsBox = section(p, mine, "posts", "Recent forum posts", el("p", { class: "gm-empty", text: "Loading…" }));
  const revBox = section(p, mine, "reviews", "Recent reviews", el("p", { class: "gm-empty", text: "Loading…" }));

  /* who-they-are cards (about, now playing, tags, RetroAchievements, stats) go in the right-hand column under the
   * account box on wide screens, and stay under the header on narrow ones; see placeSide() */
  const side = el("div", { class: "pf-side" }, ...[aboutBox, nowBox, statsBox, linkBox, raBox, steamBox].filter(Boolean));
  const budBox = buddiesBox(p, mine);
  const side2 = el("div", { class: "pf-side pf-side--more" }, ...[budBox, heartBox, listsBox, postsBox, revBox].filter(Boolean));
  const rewBox = mine ? rewardsCard() : null;
  root.replaceChildren(...[head, side, rewBox, showBox, badgeBox, blBox, wallBox, side2, mine ? syncCard() : null].filter(Boolean));
  side2.dataset.where = plus ? "aside" : "main";
  placeSide(side, side2);
  adminPanel(p.handle);
  if (mine && params.has("edit")) editor(p);

  if (blBox) backlog(p, mine, blBox);
  if (listsBox) sb.from("public_lists").select("*").eq("handle", p.handle).order("updated_at", { ascending: false }).limit(12).then(({ data, error }) => {
    listsBox.lastChild.remove();
    if (error || (!(data || []).length && !mine)) { listsBox.remove(); return; }
    if (!(data || []).length) return listsBox.append(el("p", { class: "gm-note" }, "No public lists yet. ", el("a", { href: "/games/lists/", text: "Make one →" })));
    listsBox.append(el("ul", { class: "pf-list" }, ...data.map((l) => el("li", null, el("a", { href: "/games/lists/?id=" + l.id, text: l.title }),
      el("span", { class: "gm-note", ui: " · " + l.games + (l.games === 1 ? " game" : " games") + " · ♥ " + l.likes })))));
  }, () => listsBox.remove());
  if (wallBox) wall(p, mine, wallBox);
  if (heartBox) sb.from("member_hearts").select("game_id,title,console,created_at").eq("handle", p.handle).order("created_at", { ascending: false }).limit(300).then(({ data, error }) => {
    heartBox.lastChild.remove();
    if (error) { heartBox.remove(); return; }
    if (!data || !data.length) return heartBox.append(el("p", { class: "gm-note", text: mine ? "Tap the heart on any game's info card to bank it here." : "No hearted games yet." }));
    ui(heartBox.querySelector(".pf-h span"), "♥ Hearted games (" + data.length + ")");
    heartBox.append(el("div", { class: "pf-bank" }, ...data.map((g) => el("a", { class: "pf-bank__g", href: gameUrl(g.game_id) },
      consoleChip(g.console), el("span", { class: "pf-fav__t", text: g.title })))));
  });
  if (postsBox) sb.from("forum_feed").select("id,title,category,created_at,comments,reaction_total").eq("handle", p.handle).order("created_at", { ascending: false }).limit(6).then(({ data }) => {
    postsBox.lastChild.remove();
    if (!data || !data.length) return postsBox.append(el("p", { class: "gm-note", text: "No posts yet." }));
    postsBox.append(el("ul", { class: "pf-list" }, ...data.map((f) => el("li", null,
      el("a", { href: "/games/forum/?p=" + f.id, text: f.title }),
      el("span", { class: "gm-note", text: " · " + ago(f.created_at) + " · " + plural(f.comments, "comment") })))));
  });
  if (revBox) sb.from("public_reviews").select("*").eq("handle", p.handle).order("created_at", { ascending: false }).limit(6).then(async ({ data }) => {
    revBox.lastChild.remove();
    if (!data || !data.length) return revBox.append(el("p", { class: "gm-note", text: "No reviews yet." }));
    const g = await sb.from("game_scores").select("id,title,console").in("id", data.map((r) => r.game_id));
    const titles = new Map((g.data || []).map((x) => [x.id, x]));
    revBox.append(el("ul", { class: "pf-list" }, ...data.map((r) => {
      const gm = titles.get(r.game_id);
      const rx = r.helpful != null && (r.helpful || r.funny || r.agree) ? " · 👍 " + r.helpful + " 😂 " + r.funny + " 🤝 " + r.agree : "";
      return el("li", null,
        el("a", { href: gameUrl(r.game_id), text: gm ? gm.title : "A game" }),
        r.stars != null ? el("span", { class: "gm-note", text: " · " + r.stars + " / 5" + rx }) : null,
        el("p", { class: "pf-snip", text: (() => { const t = plainText(r.body); return t.length > 160 ? t.slice(0, 157) + "…" : t; })() }));
    })));
  });
}

/* ---------------- backlog: progress bar, status tabs, list ---------------- */
async function backlog(p, mine, box) {
  // owners read their own list directly (so it works even when hidden); everyone else reads the public view
  const res = mine
    ? await sb.from("game_backlog").select("game_id,status,updated_at,games(title,console)").order("updated_at", { ascending: false }).limit(2000)
    : await sb.from("member_backlog").select("game_id,title,console,status,updated_at").eq("handle", p.handle).order("updated_at", { ascending: false }).limit(2000);
  box.lastChild.remove();
  if (res.error) { box.remove(); return; }
  let rows = (res.data || []).map((r) => r.games ? { game_id: r.game_id, status: r.status, updated_at: r.updated_at, title: r.games.title, console: r.games.console } : r);
  let filter = "";
  const body = el("div", { class: "pf-bl" });
  box.append(body);
  draw();
  function draw() {
    const c = { want: 0, playing: 0, beaten: 0, dropped: 0 };
    rows.forEach((r) => { c[r.status]++; });
    const active = c.want + c.playing + c.beaten;
    const pct = active ? Math.round((c.beaten / active) * 100) : 0;
    box.querySelector(".pf-h span").textContent = "Backlog (" + rows.length + ")";
    if (!rows.length) { body.replaceChildren(el("p", { class: "gm-note", text: mine ? "Use the backlog buttons on any game's info card (Want to play, Playing, Beaten, Dropped) to build your list." : "Nothing on the backlog yet." })); return; }
    const seg = (k, n) => n ? el("span", { class: "pf-bl__seg pf-bl__seg--" + k, style: "flex:" + n, title: BACKLOG_LABEL[k][0] + ": " + n }) : null;
    const list = rows.filter((r) => !filter || r.status === filter);
    body.replaceChildren(
      el("div", { class: "pf-bl__prog" },
        el("p", { class: "pf-bl__big" }, el("b", { text: pct + "%" }), el("span", { text: " beaten · " + c.beaten + " of " + active + " games" + (c.dropped ? " (" + c.dropped + " dropped)" : "") })),
        el("div", { class: "pf-bl__bar", role: "img", "aria-label": c.beaten + " beaten, " + c.playing + " playing, " + c.want + " want to play" }, seg("beaten", c.beaten), seg("playing", c.playing), seg("want", c.want))),
      el("div", { class: "pf-bl__tabs", role: "group", "aria-label": "Show" },
        ...[["", "All", rows.length, ""], ...BACKLOG.map(([k, l, i]) => [k, l, c[k], i])].map(([k, l, n, i]) =>
          el("button", { class: "gm-tab" + (filter === k ? " is-on" : ""), type: "button", "aria-pressed": filter === k ? "true" : "false", onclick: () => { filter = k; draw(); } },
            i ? glyph(i) : null, l + " (" + n + ")"))),
      list.length ? el("ul", { class: "pf-bl__list" }, ...list.slice(0, 300).map((r) => el("li", { class: "pf-bl__row pf-bl__row--" + r.status },
        el("span", { class: "pf-bl__st", title: BACKLOG_LABEL[r.status][0], ui: BACKLOG_LABEL[r.status][1] }),
        consoleChip(r.console),
        el("a", { class: "pf-bl__t", href: gameUrl(r.game_id), text: r.title }),
        mine ? statusSelect(r) : el("span", { class: "gm-note", text: ago(r.updated_at) }))))
        : el("p", { class: "gm-note", text: "Nothing here." }),
      list.length > 300 ? el("p", { class: "gm-note", text: "Showing the latest 300." }) : "");
  }
  function statusSelect(r) {
    const s = el("select", { class: "pf-bl__sel", "aria-label": "Status of " + r.title },
      ...BACKLOG.map(([k, l]) => el("option", { value: k, selected: k === r.status, text: l })), el("option", { value: "", text: "Remove" }));
    s.addEventListener("change", async () => {
      const v = s.value;
      const { error } = await sb.rpc("set_backlog", { p_game: r.game_id, p_status: v });
      if (error) { toast(error.message, "err"); s.value = r.status; return; }
      if (v) { r.status = v; r.updated_at = new Date().toISOString(); } else rows = rows.filter((x) => x !== r);
      sfx("tap"); draw();
    });
    return s;
  }
}

/* ---------------- guestbook ---------------- */
async function wall(p, mine, box) {
  const list = el("div", { class: "pf-wall" });
  box.lastChild.replaceWith(list);
  box.id = "wall";
  async function load() {
    const { data, error } = await sb.from("public_wall").select("*").eq("profile_handle", p.handle).order("created_at", { ascending: false }).limit(60);
    if (error) { box.remove(); return; }
    box.querySelector(".pf-h span").textContent = "Guestbook" + (data.length ? " (" + data.length + (data.length === 60 ? "+" : "") + ")" : "");
    list.replaceChildren(...data.map((n) => {
      const canDel = mine || me.admin || (me.profile && me.profile.handle === n.handle);
      return el("article", { class: "pf-note", style: "--nc:" + accentOf(n.author_accent) },
        el("span", { class: "pf-avw pf-frame--" + (n.author_frame || "none"), style: "--s:40px" }, avatar(n.avatar, n.author, 40, "pf-av")),
        el("div", { class: "pf-note__b" },
          el("header", null, el("a", { class: "rop-name", href: profileUrl(n.handle), text: n.author }), n.author_is_owner ? ownerTag() : null, n.author_is_staff ? adminTag() : null,
            el("span", { class: "gm-note", text: " · " + ago(n.created_at) }),
            canDel ? el("button", { class: "linkbtn gm-report", type: "button", text: "Delete", onclick: async () => {
              if (!confirm("Delete this note?")) return;
              const { error } = await sb.rpc("wall_delete", { p_id: n.id });
              if (error) toast(error.message, "err"); else { sfx("tap"); load(); }
            } }) : reportBtn("wall", n.id)),
          el("p", { text: n.body })));
    }));
    if (!data.length) list.append(el("p", { class: "gm-note", text: mine ? "No notes yet. Friends can sign your guestbook here." : "No notes yet. Be the first to sign it." }));
  }
  await load();
  if (!box.isConnected) return;
  if (!p.wall_open && !mine) { box.append(el("p", { class: "gm-note", text: "This guestbook is closed." })); return; }
  if (!me.user) { box.append(el("p", { class: "fr-gate" }, el("button", { class: "linkbtn", type: "button", onclick: signIn, text: "Sign in" }), " to sign the guestbook.")); return; }
  if (!me.member) { box.append(el("p", { class: "fr-gate" }, el("a", { class: "linkbtn", href: INVITE, target: "_blank", rel: "noopener", text: "Join the Discord" }), " to sign the guestbook.")); return; }
  const ta = el("textarea", { class: "gm-ta", maxlength: "300", rows: "2", placeholder: mine ? "Pin a note on your own guestbook" : "Say hi to " + p.name, "aria-label": "Guestbook note" });
  const count = el("span", { class: "gm-note", text: "0 / 300" });
  ta.addEventListener("input", () => { count.textContent = ta.value.length + " / 300"; });
  const send = el("button", { class: "btn gm-btn", type: "button", text: "Sign guestbook", onclick: async () => {
    const body = ta.value.trim(); if (!body) return;
    send.disabled = true;
    const { error } = await sb.rpc("wall_post", { p_handle: p.handle, p_body: body });
    send.disabled = false;
    if (error) { toast(error.message, "err"); sfx("error"); return; }
    ta.value = ""; count.textContent = "0 / 300"; sfx("success"); load();
  } });
  box.append(el("div", { class: "pf-wall__write" }, ta, el("div", { class: "gm-write__bar" }, send, count)));
}

/* ---------------- Supporter badge (round 22): anyone who has donated through /support/ ---------------- */
function supporterTag(p) {
  const t = el("a", { class: "pf-supporter", href: "/support/", hidden: true, ui: "♥ Supporter" });
  sb.from("member_supporters").select("supporter_since,supporter_tier").eq("handle", p.handle).maybeSingle().then(({ data, error }) => {
    if (error || !data) { t.remove(); return; }
    t.title = (data.supporter_tier === "monthly" ? "Monthly supporter" : "Supporter") + " since " + memberSince(data.supporter_since) + ". Thank you!";
    if (data.supporter_tier === "monthly") t.classList.add("pf-supporter--monthly");
    t.hidden = false;
  }, () => t.remove());
  return t;
}

/* ---------------- wide screens: a real second column ----------------
 * The account box and the profile's side cards share one right-hand column (aside#pf-aside), so the page is
 * balanced instead of everything stacking down the left. Narrow screens put both back where they were. */
const WIDE = matchMedia("(min-width: 980px)");
let sideNow = null, side2Now = null, authSpot = null, pageTheme = null;
function placeSide(side, side2) {
  sideNow = side; side2Now = side2;
  const wrap = document.querySelector(".wrap"), auth = $("gm-auth");
  if (!wrap || !auth) return;
  if (!authSpot) { authSpot = document.createComment("gm-auth"); auth.before(authSpot); }
  let aside = $("pf-aside");
  if (WIDE.matches) {
    if (!aside) { aside = el("aside", { id: "pf-aside", class: "pf-aside", "aria-label": "Account and profile details" }); authSpot.after(aside); }
    aside.replaceChildren(auth, side);
    // a short profile keeps its recent activity in the main column so neither side runs long
    if (side2.dataset.where === "aside") aside.append(side2); else { const sync = root.querySelector(".pf-sync"); if (sync) sync.before(side2); else root.append(side2); }
  } else {
    authSpot.after(auth);
    const head = root.querySelector(".pf-hero"), sync = root.querySelector(".pf-sync");
    if (head) head.after(side); else root.prepend(side);
    if (sync) sync.before(side2); else root.append(side2);
    if (aside) aside.remove();
  }
}
WIDE.addEventListener("change", () => { if (sideNow) placeSide(sideNow, side2Now); });

/* ---------------- site-admin tools on a profile ----------------
 * Drawn ONLY when the viewer is the site admin (me.admin) AND this tab holds a live control-panel session
 * (sessionStorage "site.admin", checked with site_admin_whoami). Same server actions as /control/ > Members;
 * the server re-checks the session key on every one. */
function adminToken() { try { const a = JSON.parse(sessionStorage.getItem("site.admin") || "null"); return a && typeof a.token === "string" && a.token.length === 64 ? a.token : null; } catch (e) { return null; } }
async function adminPanel(handle) {
  const tok = me.admin ? adminToken() : null;
  if (!tok || !handle) return;
  const who = await sb.rpc("site_admin_whoami", { p_token: tok }).catch(() => null);
  if (!who || who.error || !who.data || !who.data.ok) return;
  const box = el("section", { class: "pf-card pf-admin", "aria-label": "Site admin tools" });
  root.append(box);
  const call = async (fn, args, done) => {
    box.querySelectorAll("button,input,select").forEach((b) => { b.disabled = true; });
    const { data, error } = await sb.rpc(fn, Object.assign({ p_token: tok, p_handle: handle }, args));
    if (error || !data || !data.ok) { toast((error && error.message) || (data && data.error === "signed-out" ? "Control panel session ended. Sign in on /control/ again." : (data && data.error) || "That didn't work."), "err"); sfx("error"); }
    else { sfx("success"); toast(done(data), "ok"); }
    draw();
  };
  async function draw() {
    box.replaceChildren(el("h2", { class: "gm-head pf-h" }, el("span", { text: "Site admin: manage this profile" }), el("span", { class: "pf-hiddenTag", text: "Only you see this" })),
      el("p", { class: "gm-empty", text: "Loading…" }));
    const r = await sb.rpc("site_admin_member_list", { p_token: tok, p_q: handle, p_limit: 20, p_offset: 0 });
    const m = r.data && r.data.ok && (r.data.members || []).find((x) => x.handle === handle);
    box.lastChild.remove();
    if (!m) { box.append(el("p", { class: "gm-note", text: r.data && r.data.error === "signed-out" ? "Control panel session ended." : "This member isn't in the member list." })); return; }
    if (m.is_owner) { box.append(el("p", { class: "gm-note", text: "This is the site owner's profile. Member actions don't apply here." })); return; }
    const state = [m.banned ? "Banned" + (m.ban_reason ? " (" + m.ban_reason + ")" : "") : null, m.muted ? "Muted" : null,
      m.kicked_until ? "Kicked until " + new Date(m.kicked_until).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : null,
      m.forced_name ? "Forced name: " + m.forced_name : null].filter(Boolean);
    box.append(el("p", { class: "pf-admin__state" + (state.length ? " gm-bad" : " gm-ok"), text: state.length ? state.join(" · ") : "In good standing" }),
      el("p", { class: "gm-note", text: m.ratings + " ratings · " + m.reviews + " reviews · " + m.posts + " posts · " + m.comments + " comments · " + m.wall_notes + " wall notes · " + m.media + " uploads" + (m.lists != null ? " · " + m.lists + " lists" : "") }));
    const nameIn = el("input", { class: "gm-search pf-in", maxlength: "24", placeholder: "Forced name", value: m.forced_name || "", "aria-label": "Forced name" });
    const kickSel = el("select", { class: "gm-search pf-in", "aria-label": "Kick length" }, ...[["1", "1 hour"], ["24", "1 day"], ["72", "3 days"], ["168", "1 week"], ["720", "30 days"]].map(([v, t]) => el("option", { value: v, text: t })));
    const wipeSel = el("select", { class: "gm-search pf-in", "aria-label": "Content to wipe" }, ...["reviews", "comments", "posts", "ratings", "lists", "wall", "media", "reactions", "all"].map((w) => el("option", { value: w, text: w === "all" ? "everything" : w })));
    const btn = (text, fn, cls) => el("button", { class: "btn gm-btn " + (cls || ""), type: "button", text, onclick: fn });
    box.append(el("div", { class: "pf-admin__grid" },
      el("div", { class: "pf-admin__row" }, el("b", { text: "Name" }), nameIn,
        btn("Force name", () => { const n = nameIn.value.trim(); if (n.length < 2) return toast("Names are 2 to 24 characters.", "err"); call("site_admin_member_force_name", { p_name: n }, () => "Name forced"); }),
        m.forced_name ? btn("Clear", () => call("site_admin_member_force_name", { p_name: "" }, () => "Forced name cleared"), "pf-admin__soft") : null),
      el("div", { class: "pf-admin__row" }, el("b", { text: "Mute" }),
        btn(m.muted ? "Unmute" : "Mute (read-only)", () => call("site_admin_member_mute", { p_on: !m.muted }, (d) => d.muted ? "Muted" : "Unmuted"), m.muted ? "" : "pf-admin__warn")),
      el("div", { class: "pf-admin__row" }, el("b", { text: "Kick" }), kickSel,
        btn("Kick", () => call("site_admin_member_kick", { p_until: new Date(Date.now() + (+kickSel.value) * 3600e3).toISOString() }, () => "Kicked"), "pf-admin__warn"),
        m.kicked_until ? btn("Lift kick", () => call("site_admin_member_kick", { p_until: null }, () => "Kick lifted"), "pf-admin__soft") : null),
      el("div", { class: "pf-admin__row" }, el("b", { text: "Ban" }),
        m.banned ? btn("Unban", () => call("site_admin_member_ban", { p_on: false, p_reason: null }, () => "Unbanned"))
          : btn("Ban…", () => { const why = prompt("Reason for the ban (optional):", ""); if (why === null) return; call("site_admin_member_ban", { p_on: true, p_reason: why }, () => "Banned"); }, "pf-admin__bad")),
      el("div", { class: "pf-admin__row" }, el("b", { text: "Profile" }),
        btn("Reset customizations", () => { if (confirm("Reset all of this member's profile customizations?")) call("site_admin_member_reset", {}, () => "Profile reset"); }, "pf-admin__warn")),
      el("div", { class: "pf-admin__row" }, el("b", { text: "Wipe" }), wipeSel,
        btn("Delete", () => { if (confirm("Delete this member's " + (wipeSel.value === "all" ? "content of every kind" : wipeSel.value) + " for good?"))
          call("site_admin_member_wipe", { p_what: wipeSel.value }, (d) => "Deleted " + Object.entries(d.deleted || {}).map(([k, v]) => v + " " + k).join(", ")); }, "pf-admin__bad"))));
  }
  draw();
}

/* ---------------- private sync code (round 27): only ever drawn on your own profile ---------------- */
function syncCard() {
  const box = el("section", { class: "pf-card pf-sync", hidden: true });
  let code = "", shown = false;
  const val = el("code", { class: "pf-sync__code", text: "••••-••••-••••-••••" });
  const showB = el("button", { class: "linkbtn", type: "button", text: "Show", onclick: () => { shown = !shown; draw(); } });
  const copyB = el("button", { class: "btn gm-btn", type: "button", text: "Copy code", onclick: async () => {
    try { await navigator.clipboard.writeText(code); toast("Sync code copied", "ok"); } catch (e) { shown = true; draw(); toast("Copy it from the box", "info"); }
  } });
  const newB = el("button", { class: "linkbtn gm-bad", type: "button", text: "Make a new code", onclick: async () => {
    if (!confirm("Make a new sync code? Browsers linked with the old code stop syncing until you enter the new one there.")) return;
    const r = await sb.rpc("sync_regenerate"); if (r.error) { toast(r.error.message, "err"); return; }
    code = r.data; shown = true; draw(); toast("New sync code made", "ok");
  } });
  function draw() { val.textContent = shown ? code : "••••-••••-••••-••••"; showB.textContent = shown ? "Hide" : "Show"; }
  box.append(el("h2", { class: "gm-head pf-h" }, el("span", { text: "Your sync code" }), el("span", { class: "pf-hiddenTag", text: "Only you can see this" })),
    el("p", { class: "gm-note", text: "Enter this code on the site in any other browser or device to bring your trophies and arcade progress along. Keep it to yourself: anyone with it can sync to your progress." }),
    el("div", { class: "pf-sync__row" }, val, showB, copyB, newB));
  sb.rpc("my_sync_code").then(({ data, error }) => { if (error || !data) return; code = data; box.hidden = false; }, () => {});
  return box;
}

/* ---------------- rewards bank (round 31): only on your own profile ----------------
 * Opening your profile claims anything you've reached (site trophies and arcade scores included), then lists the bank:
 * Discord roles (1 name colour + up to 3 badges worn) and earned profile looks. Hidden until the database update is in. */
let claimedOnce = false;
const REW_KIND = { banner: "Banner", frame: "Frame", name_fx: "Name style" };
function rewardsCard() {
  const box = el("section", { class: "pf-card pf-sec pf-sec--rewards", hidden: true });
  const body = el("div", { class: "pf-rw" });
  const checkB = el("button", { class: "linkbtn", type: "button", text: "Check for new rewards", onclick: () => claim(true).then(load) });
  box.append(el("h2", { class: "gm-head pf-h" }, el("span", { text: "Rewards" }), el("span", { class: "pf-hiddenTag", text: "Only you see this" })), body,
    el("p", { class: "gm-note pf-rw__foot" }, "Discord roles show up in the server within a minute or so. ", checkB));
  async function claim(loud) {
    const r = await sb.rpc("claim_rewards").then((x) => x, () => ({ error: true }));
    if (r.error || !r.data || !r.data.ok) { if (loud) toast("Couldn't check right now", "err"); return false; }
    const got = r.data.earned || [], wait = r.data.pending || [];
    got.forEach((g) => toast("Reward unlocked: " + (g.icon ? g.icon + " " : "") + g.name, "ok"));
    if (wait.length) toast(wait.length === 1 ? wait[0].name + " is waiting for a quick review" : wait.length + " rewards are waiting for a quick review", "info");
    if (r.data.limited) toast("That's the daily limit for self-reported rewards. The rest unlock tomorrow.", "info");
    if (loud && !got.length && !wait.length && !r.data.limited) toast("Nothing new yet", "info");
    return true;
  }
  async function load() {
    const r = await sb.rpc("my_rewards").then((x) => x, () => ({ error: true }));
    if (r.error || !r.data || !r.data.ok) { box.hidden = true; return; }
    box.hidden = false;
    const all = r.data.rewards || [];
    const held = (x) => ["earned", "granted", "locked_on", "grandfathered"].includes(x.state);
    const tile = (x) => {
      const has = held(x), pend = x.state === "pending", off = x.state === "locked_off";
      const tag = x.slot === "fixed" ? "Always on" : x.slot === "color" ? "Name colour" : x.slot === "badge" ? "Badge role" : REW_KIND[x.kind] || "";
      let act = null;
      if (has && x.slot !== "fixed" && x.self_select && x.state !== "locked_on") {
        act = el("button", { class: "btn gm-btn pf-rw__btn" + (x.equipped ? " ghost" : ""), type: "button", text: x.equipped ? "Take off" : "Wear",
          onclick: async (e) => {
            e.currentTarget.disabled = true;
            const q = await sb.rpc("equip_reward", { p_id: x.id, p_on: !x.equipped });
            if (q.error || !q.data || !q.data.ok) { toast((q.data && q.data.error) || (q.error && q.error.message) || "Couldn't change that", "err"); e.currentTarget.disabled = false; return; }
            sfx("tap");
            if (x.kind !== "discord_role") render(); else load();
          } });
      }
      const state = pend ? "Waiting for review" : off ? "Unavailable" : x.state === "locked_on" ? "Locked on" : has ? (x.equipped ? "Wearing" : "Unlocked") : "Locked";
      return el("li", { class: "pf-rw__i" + (has ? "" : " is-locked") + (x.equipped ? " is-on" : "") + (pend ? " is-wait" : ""), title: x.hint || null },
        el("span", { class: "pf-rw__ico", "aria-hidden": "true", ui: x.icon || "🌟" }),
        el("span", { class: "pf-rw__txt" }, el("b", { text: x.name }), el("small", { text: tag + " · " + (has || pend ? state : (x.hint || "Locked")) })),
        act);
    };
    const roles = all.filter((x) => x.kind === "discord_role" && (held(x) || !x.hidden));
    const looks = all.filter((x) => x.kind !== "discord_role");
    const n = all.filter(held).length;
    const grid = (rows) => el("ul", { class: "pf-rw__grid" }, ...rows.sort((a, b) => (held(b) - held(a))).map(tile));
    body.replaceChildren(
      el("p", { class: "pf-rw__sum" }, el("b", { text: n + " / " + all.length }), el("span", { text: " unlocked · wear 1 name colour and up to 3 badge roles at a time" })),
      roles.length ? el("h3", { class: "pf-rw__h", text: "Discord roles" }) : null, roles.length ? grid(roles) : null,
      looks.length ? el("h3", { class: "pf-rw__h", text: "Profile looks" }) : null, looks.length ? grid(looks) : null);
  }
  (claimedOnce ? Promise.resolve() : claim(false)).then(() => { claimedOnce = true; load(); });
  return box;
}

/* ---------------- Buddies, Opps and messages (round 33) ---------------- */
// Add buddy / Accept / Message, and a ⋯ menu with Opps. Hidden until the database update is in, or when signed out.
function socialBtns(p) {
  const wrap = el("span", { class: "pf-social", hidden: true });
  let st = null;
  const act = async (fn, args, ok) => {
    const r = await sb.rpc(fn, args);
    if (r.error || (r.data && r.data.ok === false)) { toast((r.data && r.data.error) || r.error.message, "err"); return false; }
    if (ok) toast(ok, "ok"); return true;
  };
  async function load() {
    const r = await sb.rpc("social_status", { p_handle: p.handle }).then((x) => x, () => ({ error: true }));
    if (r.error || !r.data || !r.data.ok || r.data.self) { wrap.hidden = true; return; }
    st = r.data; draw();
  }
  function draw() {
    const kids = [];
    if (st.opp) {
      kids.push(el("span", { class: "pf-oppTag", text: "In your Opps" }));
    } else if (st.buddy) {
      kids.push(el("span", { class: "pf-budTag", title: "You're buddies", ui: "🤝 Buddies" }));
    } else if (st.incoming) {
      kids.push(el("button", { class: "btn gm-btn", type: "button", text: "Accept buddy request", onclick: async () => { if (await act("buddy_respond", { p_handle: p.handle, p_accept: true }, "You're buddies now")) { sfx("success"); load(); } } }));
    } else if (st.outgoing) {
      kids.push(el("button", { class: "btn ghost gm-btn", type: "button", text: "Requested", title: "Cancel the request", onclick: async () => { if (await act("buddy_remove", { p_handle: p.handle })) load(); } }));
    } else if (me.member) {
      kids.push(el("button", { class: "btn gm-btn", type: "button", text: "＋ Add buddy", onclick: async () => { if (await act("buddy_request", { p_handle: p.handle }, "Buddy request sent")) load(); } }));
    }
    if (st.can_dm) kids.push(el("a", { class: "btn ghost gm-btn", href: "/games/buddies/?dm=" + encodeURIComponent(p.handle), text: "Message" }));
    const menu = el("div", { class: "pf-more__menu", hidden: true, role: "menu" },
      st.buddy ? el("button", { type: "button", role: "menuitem", text: "Remove buddy", onclick: async () => { if (confirm("Remove " + p.name + " from your buddies?") && await act("buddy_remove", { p_handle: p.handle }, "Removed")) load(); } }) : null,
      st.opp ? el("button", { type: "button", role: "menuitem", text: "Remove from Opps", onclick: async () => { if (await act("opp_remove", { p_handle: p.handle }, "Removed from Opps")) { opps.delete(p.handle); load(); } } })
        : el("button", { type: "button", role: "menuitem", class: "gm-bad", text: "Add to Opps", onclick: async () => {
            if (!confirm("Add " + p.name + " to your Opps? They won't be able to message you, add you, follow you or sign your guestbook, and you won't see what they post. They aren't told.")) return;
            if (await act("opp_add", { p_handle: p.handle }, "Added to your Opps")) { opps.add(p.handle); load(); } } }));
    const more = el("button", { class: "btn ghost gm-btn pf-more", type: "button", "aria-haspopup": "menu", "aria-label": "More", text: "⋯",
      onclick: (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; } });
    if (!wrap.dataset.closer) { wrap.dataset.closer = "1"; document.addEventListener("click", () => { wrap.querySelectorAll(".pf-more__menu").forEach((m) => { m.hidden = true; }); }); }
    kids.push(el("span", { class: "pf-more__wrap" }, more, menu));
    wrap.replaceChildren(...kids); wrap.hidden = false;
  }
  if (me.user) load();
  return wrap;
}

// their buddies (unless they hid the list)
function buddiesBox(p, mine) {
  const box = el("section", { class: "pf-card pf-sec pf-sec--buddies", hidden: true },
    el("h2", { class: "gm-head pf-h" }, el("span", { text: "Buddies" })));
  sb.rpc("buddies_of", { p_handle: p.handle }).then(({ data, error }) => {
    if (error || !data || !data.ok) return;
    if (data.hidden && !mine) return;
    const list = data.buddies || [];
    if (!list.length && !mine) return;
    box.querySelector(".pf-h span").textContent = "Buddies" + (data.total ? " (" + data.total + ")" : "");
    if (data.hidden) box.querySelector(".pf-h").append(el("span", { class: "pf-hiddenTag", text: "Hidden from visitors" }));
    box.append(list.length ? el("div", { class: "pf-buds" }, ...list.map((b) => el("a", { class: "pf-bud", href: "/games/profile/?u=" + encodeURIComponent(b.handle), title: b.name },
        el("span", { class: "pf-avw pf-frame--" + (b.frame || "none"), style: "--s:44px" }, avatar(b.avatar, b.name, 44, "pf-av")), el("span", { class: "pf-bud__n", text: b.name }))))
      : el("p", { class: "gm-note" }, "No buddies yet. ", el("a", { href: "/games/buddies/", text: "Find your people →" })));
    box.hidden = false;
  }, () => {});
  return box;
}

/* ---------------- follow button + follower counts (round 21) ---------------- */
function followBtn(p) {
  const b = el("button", { class: "btn gm-btn pf-follow", type: "button", hidden: true });
  let on = false;
  const draw = () => { b.textContent = on ? "✓ Following" : "＋ Follow"; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); };
  sb.rpc("follow_info", { p_handle: p.handle }).then(({ data, error }) => {
    if (error || !me.user) return;          // database update not run yet, or signed out: no button
    on = !!(data && data[0] && data[0].i_follow); draw(); b.hidden = false;
  }, () => {});
  b.addEventListener("click", async () => {
    if (!me.member) { toast("Join the Discord to follow members."); return; }
    b.disabled = true;
    const { data, error } = await sb.rpc("toggle_follow", { p_handle: p.handle });
    b.disabled = false;
    if (error) { toast(error.message, "err"); return; }
    on = data === true; draw(); sfx(on ? "success" : "tap"); statsChanged();
    document.querySelectorAll(".pf-fcount__n").forEach((x) => { x.textContent = String(Math.max(0, (+x.textContent || 0) + (on ? 1 : -1))); });
  });
  return b;
}
function followCounts(p, mine) {
  const box = el("span", { class: "pf-fcount", hidden: true });
  sb.rpc("follow_info", { p_handle: p.handle }).then(({ data, error }) => {
    if (error || !data || !data[0]) return;
    const f = +data[0].followers || 0, g = +data[0].following || 0;
    box.replaceChildren(el("span", null, el("b", { class: "pf-fcount__n", text: String(f) }), f === 1 ? " follower" : " followers"),
      el("span", { class: "pf-fcount__dot", "aria-hidden": "true", text: "·" }), el("span", null, el("b", { text: String(g) }), " following"),
      mine ? el("span", { class: "pf-fcount__dot", "aria-hidden": "true", text: "·" }) : "", mine ? el("a", { class: "linkbtn", href: "/games/feed/", text: "Your feed →" }) : "");
    box.hidden = false;
  }, () => {});
  return box;
}

/* ---------------- RetroAchievements card ----------------
 * Points and mastered games come from the ra-sync function (it holds the RA key); the picture straight from RA. */
function raCard(p, mine) {
  const num = (v, k) => el("div", { class: "pf-ra__n" }, el("b", { text: v == null ? "–" : Number(v).toLocaleString() }), el("span", { text: k }));
  const nums = el("div", { class: "pf-ra__nums" }, num(p.ra_points, "points"), num(p.ra_masteries, "mastered"));
  const card = el("section", { class: "pf-card pf-sec pf-ra" },
    el("h2", { class: "gm-head pf-h", text: "RetroAchievements" }),
    el("a", { class: "pf-ra__who", href: raUserUrl(p.ra_user), target: "_blank", rel: "noopener nofollow" },
      el("img", { class: "pf-ra__pic", src: "https://media.retroachievements.org/UserPic/" + encodeURIComponent(p.ra_user) + ".png", alt: "", loading: "lazy", referrerpolicy: "no-referrer", onerror: (e) => e.target.remove() }),
      el("span", null, el("b", { text: p.ra_user }), p.ra_verified ? el("span", { class: "pf-ra__ok", title: "Their RetroAchievements motto confirms this account", ui: " ✔ verified" }) : null)),
    nums,
    mine && !p.ra_verified ? el("p", { class: "gm-note", ui: "To show the ✔, put rop:" + p.handle + " anywhere in your RetroAchievements motto. It updates within a few hours." }) : null);
  // ask for fresh numbers (the function keeps them for 6 hours, so this is cheap)
  sb.functions.invoke("ra-sync", { body: { handle: p.handle } }).then(({ data }) => {
    if (!data || !data.ok || data.cached) return;
    nums.replaceWith(el("div", { class: "pf-ra__nums" }, num(data.ra_points, "points"), num(data.ra_masteries, "mastered")));
  }, () => {});
  return card;
}

/* ---------------- editor ---------------- */
async function toWebp(file, w, h, q) {
  const bmp = await createImageBitmap(file);
  const want = w / h, have = bmp.width / bmp.height;
  const sw = have > want ? bmp.height * want : bmp.width, sh = have > want ? bmp.height : bmp.width / want;   // centre crop to w:h
  const scale = Math.min(1, w / sw);
  const c = document.createElement("canvas"); c.width = Math.round(sw * scale); c.height = Math.round(sh * scale);
  c.getContext("2d").drawImage(bmp, (bmp.width - sw) / 2, (bmp.height - sh) / 2, sw, sh, 0, 0, c.width, c.height);
  return await new Promise((res) => c.toBlob(res, "image/webp", q || 0.86));
}
async function tidy(bucket, ...keepUrls) {
  try { const ls = await sb.storage.from(bucket).list(me.user.id); const keep = keepUrls.filter(Boolean).map((u) => u.split("/").pop()); const old = (ls.data || []).map((o) => o.name).filter((n) => !keep.includes(n)); if (old.length) await sb.storage.from(bucket).remove(old.map((n) => me.user.id + "/" + n)); } catch (e) {}
}
/* a game search box: onPick(game) */
function gameSearch(placeholder, onPick, skip) {
  const q = el("input", { class: "gm-search pf-in", type: "search", placeholder, "aria-label": placeholder });
  const res = el("div", { class: "pf-res" });
  let t = 0;
  q.addEventListener("input", () => { clearTimeout(t); t = setTimeout(async () => {
    const s = q.value.trim(); if (s.length < 2) { res.replaceChildren(); return; }
    await hasSearchKey(); const { data } = await (titleSearch(sb.from("game_scores").select("id,title,console"), s)).order("votes", { ascending: false }).limit(8);
    res.replaceChildren(...(data || []).filter((x) => !(skip && skip(x))).map((x) =>
      el("button", { type: "button", class: "pf-res__b", onclick: () => onPick(x) }, consoleChip(x.console), " " + x.title)));
    if (!res.children.length) res.append(el("p", { class: "gm-note", text: "No match. You can add missing games on the Ratings page." }));
  }, 220); });
  return el("div", { class: "pf-slot__q" }, q, res);
}

function editor(p) {
  const prof = me.profile || {};
  const plus = "banner" in p;
  const max = plus ? 6 : 3;
  const st = {
    pic: prof.custom_avatar || null, color: prof.motto_color || "white",
    banner: p.banner || "maroon", accent: p.accent || "maroon", frame: p.frame || "none", fx: p.name_fx || "plain",
    emoji: p.status_emoji || "", now: p.now_playing || null, hidden: new Set(p.hidden_sections || []), wall: p.wall_open !== false,
    pin: p.pinned_badge || "", links: Object.assign({}, p.links || {}), page: p.page_fx || "none",
  };
  const favs = (Array.isArray(p.favorites) ? p.favorites : []).slice(0, max);
  while (favs.length < max) favs.push(null);

  const d = el("dialog", { class: "sx-modal pf-dlg pf-dlg--big", "aria-label": "Edit profile" });
  const note = el("p", { class: "gm-note", role: "status" });
  const close = () => { d.close(); };

  /* live preview of the hero */
  const pv = el("div", { class: "pf-pv" });
  const name = el("input", { class: "gm-search pf-in", maxlength: "24", value: prof.display_name || "", placeholder: prof.name || "Your Discord name", "aria-label": "Username" });
  const pron = el("input", { class: "gm-search pf-in", maxlength: "24", value: p.pronouns || "", placeholder: "e.g. she/her, he/him, they/them", "aria-label": "Pronouns" });
  const motto = el("input", { class: "gm-search pf-in", maxlength: "60", value: prof.motto || "", placeholder: "A line that sums you up", "aria-label": "Motto" });
  const stText = el("input", { class: "gm-search pf-in", maxlength: "80", value: p.status_text || "", placeholder: "What are you up to?", "aria-label": "Status" });
  function paint() {
    const b = bannerStyle(st.banner);
    pv.style.setProperty("--acc", accentOf(st.accent));
    const nm = name.value.trim() || prof.name || "You";
    pv.replaceChildren(el("div", { class: b.cls, style: b.style }),
      el("div", { class: "pf-pv__body" }, avatarFramed(st.pic || prof.avatar, nm, 72, st.frame),
        el("div", null,
          el("b", { class: "pf-pv__name" }, el("span", { class: nameFx(st.fx), "data-text": nm, text: nm }), st.pin ? el("span", { class: "pf-pin", text: (BADGES.find((x) => x[0] === st.pin) || [])[1] || "" }) : null),
          flair && flair.value.trim() ? el("span", { class: "pf-flair" + (me.admin ? " pf-flair--own" : ""), text: flair.value.trim() }) : null,
          pron.value.trim() ? el("span", { class: "pf-pron", text: pron.value.trim() }) : null,
          (st.emoji || stText.value.trim()) ? el("p", { class: "pf-status" }, st.emoji ? el("span", { class: "pf-status__e", text: st.emoji }) : null, stText.value.trim()) : null,
          motto.value.trim() ? el("p", { class: "pf-motto " + colorClass(st.color), text: "“" + motto.value.trim() + "”" }) : null)));
  }
  const flair = (me.staff || me.admin) && "flair_text" in p ? el("input", { class: "gm-search pf-in", maxlength: "24", value: p.flair_text || "", placeholder: me.admin ? "e.g. Founder, Head Honcho" : "e.g. Moderator, Event Host", "aria-label": "Flair" }) : null;
  [name, pron, motto, stText, flair].filter(Boolean).forEach((x) => x.addEventListener("input", paint));

  const swatchRow = (items, cur, set, cls, label, deco) => {
    const row = el("div", { class: "pf-sw " + (cls || ""), role: "radiogroup", "aria-label": label });
    for (const [k, l] of items) {
      const b = el("button", { type: "button", class: "pf-sw__b " + (deco ? deco(k) : "") + (k === cur() ? " is-on" : ""), role: "radio", "aria-checked": k === cur() ? "true" : "false", title: l, "aria-label": l,
        onclick: () => { set(k); row.querySelectorAll(".pf-sw__b").forEach((x) => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-checked", on ? "true" : "false"); }); paint(); } },
      );
      if (cls === "pf-sw--txt") b.textContent = l;
      row.append(b);
    }
    return row;
  };

  /* --- Basics --- */
  const file = el("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/gif", hidden: true, onchange: async () => {
    const f = file.files && file.files[0]; if (!f) return;
    if (f.size > 8 * 1024 * 1024) { note.textContent = "That picture is over 8 MB."; return; }
    note.textContent = "Uploading…";
    try {
      const blob = await toWebp(f, 256, 256);
      const path = me.user.id + "/" + Date.now() + ".webp";
      const up = await sb.storage.from("avatars").upload(path, blob, { contentType: "image/webp", cacheControl: "31536000" });
      if (up.error) throw up.error;
      st.pic = SB_URL + "/storage/v1/object/public/avatars/" + path;
      paint(); note.textContent = "Picture ready. Press Save to keep it.";
    } catch (e) { note.textContent = "That picture didn't upload: " + (e.message || e); }
    file.value = "";
  } });
  const basics = el("div", { class: "pf-tabpane" },
    el("label", { class: "pf-lab", text: "Username" }), name,
    el("p", { class: "gm-note", text: "2 to 24 letters, numbers, spaces, _ . or -. Leave empty to use your Discord name." }),
    plus ? el("label", { class: "pf-lab", text: "Pronouns (optional)" }) : null, plus ? pron : null,
    el("label", { class: "pf-lab", text: "Profile picture" }),
    el("div", { class: "pf-picrow" },
      el("button", { class: "btn gm-btn", type: "button", text: "Upload a picture", onclick: () => file.click() }),
      el("button", { class: "linkbtn", type: "button", text: "Use my Discord picture", onclick: () => { st.pic = null; paint(); } }), file),
    el("label", { class: "pf-lab", text: "Motto" }), motto,
    swatchRow(COLORS, () => st.color, (k) => { st.color = k; }, "", "Motto colour", (k) => colorClass(k)));

  /* --- Look --- */
  const bfile = el("input", { type: "file", accept: "image/png,image/jpeg,image/webp,image/gif", hidden: true, onchange: async () => {
    const f = bfile.files && bfile.files[0]; if (!f) return;
    if (f.size > 12 * 1024 * 1024) { note.textContent = "That image is over 12 MB."; return; }
    note.textContent = "Uploading banner…";
    try {
      const blob = await toWebp(f, 1500, 500, 0.84);
      const path = me.user.id + "/" + Date.now() + ".webp";
      const up = await sb.storage.from("banners").upload(path, blob, { contentType: "image/webp", cacheControl: "31536000" });
      if (up.error) throw up.error;
      st.banner = BANNER_OK + path; banRow.querySelectorAll(".pf-sw__b").forEach((x) => x.classList.remove("is-on"));
      paint(); note.textContent = "Banner ready. Press Save to keep it.";
    } catch (e) { note.textContent = "That banner didn't upload: " + (e.message || e); }
    bfile.value = "";
  } });
  const banRow = swatchRow(BANNERS, () => st.banner, (k) => { st.banner = k; }, "pf-sw--ban", "Banner", (k) => "pf-ban pf-ban--" + k);
  const look = plus ? el("div", { class: "pf-tabpane", hidden: true },
    el("label", { class: "pf-lab", text: "Banner" }), banRow,
    el("div", { class: "pf-picrow" }, el("button", { class: "btn gm-btn", type: "button", text: "Upload my own banner", onclick: () => bfile.click() }), el("span", { class: "gm-note", text: "Wide images work best (3:1, cropped from the centre)." }), bfile),
    el("label", { class: "pf-lab", text: "Accent colour" }),
    swatchRow(Object.keys(ACCENTS).map((k) => [k, ACCENT_NAMES[k]]), () => st.accent, (k) => { st.accent = k; }, "pf-sw--acc", "Accent colour", (k) => "pf-acc--" + k),
    el("label", { class: "pf-lab", text: "Picture frame" }),
    swatchRow(FRAMES, () => st.frame, (k) => { st.frame = k; }, "pf-sw--txt", "Picture frame"),
    el("label", { class: "pf-lab", text: "Name style" }),
    swatchRow(NAME_FX, () => st.fx, (k) => { st.fx = k; }, "pf-sw--txt", "Name style"),
    el("label", { class: "pf-lab", text: "Pinned badge (shows next to your name)" }),
    (() => {
      const got = earned(p, { rank: 0 });
      const s = el("select", { class: "gm-search pf-in", "aria-label": "Pinned badge" }, el("option", { value: "", text: "None" }),
        ...BADGES.filter((b) => got.includes(b) || b[0] === "podium").map((b) => el("option", { value: b[0], selected: b[0] === st.pin, text: b[2] })));
      s.addEventListener("change", () => { st.pin = s.value; paint(); });
      return s;
    })()) : null;

  /* --- Admin / owner exclusives --- */
  const hasX = plus && "page_fx" in p && (me.staff || me.admin);
  const xset = (k) => [...((me.staff || me.admin) ? X_ADMIN[k] : []), ...(me.admin ? X_OWNER[k] : [])];
  const hex = me.admin ? el("input", { type: "color", class: "pf-hex", value: /^#[0-9a-f]{6}$/i.test(st.accent) ? st.accent : accentOf(st.accent), "aria-label": "Any accent colour" }) : null;
  if (hex) hex.addEventListener("input", () => { st.accent = hex.value; paint(); });
  const excl = hasX ? el("div", { class: "pf-tabpane pf-xpane", hidden: true },
    el("p", { class: "pf-xhead" }, me.admin ? "Owner + Admin exclusives" : "Admin exclusives",
      el("small", { text: me.admin ? "Only you can use the gold set. Admins get the red set." : "Only Admins (and the site owner) can use these." })),
    el("label", { class: "pf-lab", text: "Flair (shows under your name)" }), flair,
    el("label", { class: "pf-lab", text: "Exclusive banners" }),
    swatchRow(xset("banners"), () => st.banner, (k) => { st.banner = k; banRow.querySelectorAll(".pf-sw__b").forEach((x) => x.classList.remove("is-on")); }, "pf-sw--ban", "Exclusive banner", (k) => "pf-ban pf-ban--" + k),
    el("label", { class: "pf-lab", text: "Exclusive frames" }),
    swatchRow(xset("frames"), () => st.frame, (k) => { st.frame = k; }, "pf-sw--txt", "Exclusive frame"),
    el("label", { class: "pf-lab", text: "Exclusive name styles" }),
    swatchRow(xset("fx"), () => st.fx, (k) => { st.fx = k; }, "pf-sw--txt", "Exclusive name style"),
    el("label", { class: "pf-lab", text: "Page effect (covers your whole profile page)" }),
    swatchRow([["none", "None"], ...xset("page")], () => st.page, (k) => { st.page = k; }, "pf-sw--txt", "Page effect"),
    hex ? el("label", { class: "pf-lab", text: "Any accent colour" }) : null,
    hex ? el("div", { class: "pf-picrow" }, hex, el("span", { class: "gm-note", text: "Overrides the accent swatches." })) : null) : null;

  /* --- Theme (round 35): the whole page, live behind this window --- */
  const th = Object.assign({}, pageTheme || {});
  let thWas = JSON.stringify(pageTheme || null), thSaved = false;
  const thNote = el("p", { class: "gm-note" });
  const thBox = el("div", { class: "pf-tabpane", hidden: true });
  const thFile = el("input", { type: "file", accept: "image/png,image/jpeg,image/webp", hidden: true, onchange: async () => {
    const f = thFile.files && thFile.files[0]; if (!f) return;
    if (f.size > 12 * 1024 * 1024) { thNote.textContent = "That image is over 12 MB."; return; }
    thNote.textContent = "Uploading background…";
    try {
      const blob = await toWebp(f, 1920, 1080, 0.78);
      const path = me.user.id + "/bg-" + Date.now() + ".webp";
      const up = await sb.storage.from("banners").upload(path, blob, { contentType: "image/webp", cacheControl: "31536000" });
      if (up.error) throw up.error;
      th.bg_image = BANNER_OK + path; if (!th.preset) th.preset = "haven";
      thNote.textContent = "Background ready. Press Save to keep it."; drawTheme();
    } catch (e) { thNote.textContent = "That picture didn't upload: " + (e.message || e); }
    thFile.value = "";
  } });
  function drawTheme() {
    const on = !!th.preset;
    applyTheme(on ? th : null);
    const o = fullTheme(on ? th : { preset: "haven" });
    const colour = (k, label) => {
      const i = el("input", { type: "color", value: o[k] || (k === "text" ? (lum(o.card) > 0.4 ? "#121a16" : "#eef2ef") : "#000000"), "aria-label": label, disabled: !on });
      i.addEventListener("input", () => { th[k] = i.value; applyTheme(th); });
      i.addEventListener("change", drawTheme);
      return el("label", { class: "pt-color" }, i, el("span", { text: label }));
    };
    const chip = (label, isOn, fn, dis) => el("button", { type: "button", class: "pt-chip" + (isOn ? " is-on" : ""), "aria-pressed": isOn ? "true" : "false", disabled: !!dis, text: label, onclick: () => { fn(); drawTheme(); } });
    thBox.replaceChildren(
      el("p", { class: "gm-note", text: "Colours your whole profile page, for everyone who visits it. Changes show behind this window as you go." }),
      el("label", { class: "pf-lab", text: "Start from" }),
      el("div", { class: "pt-presets" },
        el("button", { type: "button", class: "pt-preset" + (on ? "" : " is-on"), onclick: () => { for (const k in th) delete th[k]; drawTheme(); } },
          el("span", { class: "pt-preset__sw", style: "background:linear-gradient(135deg,#0b0f0d,#17201c)" }), "Site default"),
        ...THEMES.map(([k, label, t]) => el("button", { type: "button", class: "pt-preset" + (th.preset === k ? " is-on" : ""), onclick: () => {
          const img = th.bg_image; for (const x in th) delete th[x]; th.preset = k; if (img) th.bg_image = img; drawTheme(); } },
          el("span", { class: "pt-preset__sw", style: "background:linear-gradient(135deg," + t.bg + "," + t.bg2 + ")" },
            el("i", { style: "background:" + t.accent }), el("i", { style: "background:" + t.accent2 }), el("i", { style: "background:" + t.card })), label))),
      on ? el("label", { class: "pf-lab", text: "Colours" }) : null,
      on ? el("div", { class: "pt-colors" }, colour("bg", "Background"), colour("bg2", "Background fade"), colour("card", "Cards"),
        colour("accent", "Accent"), colour("accent2", "Highlight"), colour("text", "Text")) : null,
      on ? el("label", { class: "pf-lab", text: "Pattern" }) : null,
      on ? el("div", { class: "pt-row" }, ...T_PATTERNS.map(([k, label]) => chip(label, o.pattern === k, () => { th.pattern = k; }))) : null,
      on ? el("label", { class: "pf-lab", text: "Cards" }) : null,
      on ? el("div", { class: "pt-row" },
        chip("Glow", o.glow, () => { th.glow = !o.glow; }),
        chip("Solid", o.alpha >= 1, () => { th.card_alpha = 1; }), chip("See-through", o.alpha < 1 && o.alpha >= 0.75, () => { th.card_alpha = 0.86; }), chip("Glass", o.alpha < 0.75, () => { th.card_alpha = 0.6; })) : null,
      on ? el("label", { class: "pf-lab", text: "Background picture" }) : null,
      on ? el("div", { class: "pt-row" },
        o.img ? el("img", { class: "pt-bgthumb", src: o.img, alt: "" }) : null,
        el("button", { class: "btn gm-btn", type: "button", text: o.img ? "Change picture" : "Upload a picture", onclick: () => thFile.click() }),
        o.img ? el("button", { class: "linkbtn", type: "button", text: "Remove", onclick: () => { delete th.bg_image; drawTheme(); } }) : null) : null,
      thFile, thNote);
  }
  drawTheme();

  /* --- About --- */
  const bio = el("textarea", { class: "gm-ta", maxlength: "600", rows: "6", placeholder: "Who you are, what you play, your hottest take…", "aria-label": "About me" });
  bio.value = p.bio || "";
  const bioN = el("span", { class: "gm-note", text: bio.value.length + " / 600" });
  bio.addEventListener("input", () => { bioN.textContent = bio.value.length + " / 600"; });
  const emo = el("input", { class: "gm-search pf-in pf-in--emo", maxlength: "8", value: st.emoji, placeholder: "🙂", "aria-label": "Status emoji" });
  emo.addEventListener("input", () => { st.emoji = emo.value.trim(); paint(); });
  const nowBox = el("div", { class: "pf-nowedit" });
  const drawNow = () => nowBox.replaceChildren(st.now
    ? el("div", { class: "pf-slot" }, consoleChip(st.now.console), el("span", { class: "pf-fav__t", text: st.now.title }), el("button", { class: "linkbtn", type: "button", text: "Clear", onclick: () => { st.now = null; drawNow(); } }))
    : gameSearch("Search for what you're playing", (g) => { st.now = g; drawNow(); }));
  drawNow();
  const about = plus ? el("div", { class: "pf-tabpane", hidden: true },
    el("label", { class: "pf-lab", text: "Status" }),
    el("div", { class: "pf-emorow" }, emo, stText),
    el("div", { class: "pf-emopick" }, ...STATUS_EMOJI.map((e) => el("button", { type: "button", class: "pf-emo", text: e, "aria-label": "Use " + e, onclick: () => { st.emoji = e; emo.value = e; paint(); } })),
      el("button", { type: "button", class: "linkbtn", text: "Clear", onclick: () => { st.emoji = ""; emo.value = ""; stText.value = ""; paint(); } })),
    el("label", { class: "pf-lab", text: "Now playing" }), nowBox,
    el("label", { class: "pf-lab", text: "About me" }), bio, bioN) : null;

  /* --- Showcase --- */
  const favRows = el("div", { class: "pf-favedit" });
  const drawFavs = () => favRows.replaceChildren(...favs.map((g, i) => favSlot(i)));
  function favSlot(i) {
    const g = favs[i];
    const move = (dir) => { const j = i + dir; if (j < 0 || j >= favs.length) return; [favs[i], favs[j]] = [favs[j], favs[i]]; drawFavs(); };
    if (g) return el("div", { class: "pf-slot" }, el("span", { class: "pf-fav__n", text: String(i + 1) }), consoleChip(g.console),
      el("span", { class: "pf-fav__t", text: g.title }),
      el("button", { class: "linkbtn", type: "button", "aria-label": "Move up", text: "↑", disabled: i === 0, onclick: () => move(-1) }),
      el("button", { class: "linkbtn", type: "button", "aria-label": "Move down", text: "↓", disabled: i === favs.length - 1, onclick: () => move(1) }),
      el("button", { class: "linkbtn", type: "button", text: "Change", onclick: () => { favs[i] = null; drawFavs(); } }));
    return el("div", { class: "pf-slot pf-slot--empty" }, el("span", { class: "pf-fav__n", text: String(i + 1) }),
      gameSearch("Search for showcase game #" + (i + 1), (x) => { favs[i] = x; drawFavs(); }, (x) => favs.some((f) => f && f.id === x.id)));
  }
  drawFavs();
  const show = el("div", { class: "pf-tabpane", hidden: true }, el("p", { class: "gm-note", text: "Your top " + max + ", in order. They show as big tiles on your profile." }), favRows);

  /* --- Gamer tags --- */
  const linkIns = {};
  const tags = plus ? el("div", { class: "pf-tabpane", hidden: true },
    el("p", { class: "gm-note", text: "Type the name or tag only, not a link. The site builds the link." }),
    el("div", { class: "pf-linkedit" }, ...LINKS.map(([k, label]) => {
      linkIns[k] = el("input", { class: "gm-search pf-in", maxlength: "40", value: st.links[k] || "", placeholder: label, "aria-label": label });
      return el("label", { class: "pf-linkedit__row" }, el("span", { text: label }), linkIns[k]);
    }))) : null;

  /* --- findable in the site-wide search (round 26): off until the member turns it on --- */
  const findC = el("input", { type: "checkbox", disabled: true });
  let findWas = null;
  const findBox = el("label", { class: "pf-check pf-check--wall", hidden: true }, findC,
    el("span", null, "Let people find me in the site search ", el("small", { class: "gm-note", text: "(anyone can then look up your name and open your profile)" })));
  sb.from("profiles").select("searchable").eq("id", me.user.id).maybeSingle().then(({ data, error }) => {
    if (error || !data) return;            // database update 26 not run yet
    findWas = !!data.searchable; findC.checked = findWas; findC.disabled = false; findBox.hidden = false;
  }, () => {});

  /* --- Sections --- */
  const secs = plus ? el("div", { class: "pf-tabpane", hidden: true },
    el("p", { class: "gm-note", text: "Untick anything you'd rather keep off your profile." }),
    el("div", { class: "pf-checks" }, ...SECTIONS.map(([k, label]) => {
      const c = el("input", { type: "checkbox", checked: !st.hidden.has(k) });
      c.addEventListener("change", () => { if (c.checked) st.hidden.delete(k); else st.hidden.add(k); });
      return el("label", { class: "pf-check" }, c, el("span", { text: label }));
    })),
    (() => {
      const c = el("input", { type: "checkbox", checked: st.wall });
      c.addEventListener("change", () => { st.wall = c.checked; });
      return el("label", { class: "pf-check pf-check--wall" }, c, el("span", { text: "Let other members sign my guestbook" }));
    })(),
    findBox) : null;

  /* tabs */
  const panes = [["Basics", basics], ["Look", look], ["Theme", thBox], ["Exclusive", excl], ["About", about], ["Showcase", show], ["Gamer tags", tags], ["Sections", secs]].filter(([, x]) => x);
  const tabBar = el("div", { class: "pf-etabs", role: "tablist" }, ...panes.map(([label, pane], i) => el("button", { class: "pf-etab" + (i ? "" : " is-on"), type: "button", role: "tab", "aria-selected": i ? "false" : "true",
    text: label, onclick: (e) => { panes.forEach(([, x]) => { x.hidden = x !== pane; }); tabBar.querySelectorAll(".pf-etab").forEach((t) => { const on = t === e.currentTarget; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", on ? "true" : "false"); }); } })));

  const save = el("button", { class: "btn gm-btn", type: "button", text: "Save profile", onclick: async () => {
    save.disabled = true; note.textContent = "Saving…";
    const a = await sb.rpc("update_my_profile", { p_name: name.value.trim(), p_avatar: st.pic || "", p_motto: motto.value.trim(), p_color: st.color, p_favs: favs.filter(Boolean).map((g) => g.id) });
    if (a.error) { save.disabled = false; note.textContent = a.error.message; sfx("error"); return; }
    if (plus) {
      const links = {}; for (const [k] of LINKS) { const v = linkIns[k].value.trim(); if (v) links[k] = v; }
      const b = await sb.rpc("update_my_profile_extras", { p: {
        bio: bio.value, pronouns: pron.value.trim(), status_emoji: st.emoji, status_text: stText.value.trim(), now_playing: st.now ? st.now.id : "",
        banner: st.banner, accent: st.accent, frame: st.frame, name_fx: st.fx, links, hidden_sections: [...st.hidden], wall_open: st.wall, pinned_badge: st.pin,
        ...(hasX ? { flair_text: flair ? flair.value.trim() : "", page_fx: st.page } : {}) } });
      if (b.error) { save.disabled = false; note.textContent = b.error.message; sfx("error"); return; }
      // RetroAchievements tag doubles as the RA account the profile card syncs from (round 20)
      if (p.ra_user !== undefined && (links.ra || null) !== (p.ra_user || null)) {
        const r = await sb.rpc("set_my_ra", { p_user: links.ra || "" });
        if (r.error) toast(r.error.message, "err");
      }
    }
    const thNow = th.preset ? th : null;
    if (JSON.stringify(thNow) !== thWas) {
      const t = await sb.rpc("set_my_page_theme", { p: thNow });
      if (t.error) toast(/set_my_page_theme|function/i.test(t.error.message) ? "Page themes switch on with the next database update." : t.error.message, "err");
      else { pageTheme = (t.data && t.data.theme) || null; thWas = JSON.stringify(pageTheme); }
    }
    thSaved = true;
    if (findWas !== null && findC.checked !== findWas) {
      const f = await sb.rpc("set_my_searchable", { p_on: findC.checked });
      if (f.error) toast(f.error.message, "err");
    }
    save.disabled = false;
    sfx("success"); toast("Profile saved", "ok");
    tidy("avatars", st.pic);
    if (plus) tidy("banners", typeof st.banner === "string" && st.banner.startsWith(BANNER_OK) ? st.banner : "", pageTheme && pageTheme.bg_image);
    close();
    const { data: s } = await sb.auth.getSession();
    await loadMe(s.session); render();
  } });

  d.append(
    el("div", { class: "pf-dlg__head" }, el("h2", { text: "Edit profile" }), el("button", { class: "sx-x pf-x", type: "button", "aria-label": "Close", text: "✕", onclick: close })),
    pv, tabBar, ...panes.map(([, x]) => x),
    plus ? "" : el("p", { class: "gm-note", text: "Banners, colours, frames, the About box, backlog and guestbook switch on with the next database update." }),
    el("div", { class: "pf-dlg__foot" }, save, note));
  paint();
  document.body.append(d);
  d.addEventListener("close", () => { d.remove(); if (!thSaved) applyTheme(pageTheme); });
  d.showModal();
}

subnav($("rop-tabs"), "");
onAuth(() => render());
