#!/usr/bin/env python3
"""Builds the /guide/ page data from guide/HOW_TO_GUIDE.md.

    python3 tools/make-guide.py

Reads guide/HOW_TO_GUIDE.md (the master no-AI how-to guide, copied from the project's shared files) and writes
guide/guide-data.js (window.GUIDE = {...}): parts, sections with pre-rendered HTML, the glossary as terms, and
search text. Re-run it whenever the guide changes, then bump ?v= on guide-data.js in guide/index.html.

The markdown is our own, so this handles only what the guide uses: headings, paragraphs, bullet and numbered lists
(nested by indent), tables, fenced code, block quotes, **bold**, *italic*, `code` and [links](url).
"""
import html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "guide", "HOW_TO_GUIDE.md")
OUT = os.path.join(ROOT, "guide", "guide-data.js")

# Per-section facts for the Browse table: kind, difficulty 1-5, rough size, status.
META = {
    "intro": ("Start", 1, "5 min", "Read first"),
    "0.1": ("Start", 1, "5 min", "Read first"), "0.2": ("Start", 1, "5 min", "Read first"), "0.3": ("Start", 1, "Reference", "Reference"),
    "1.1": ("Setup", 1, "30 min", "Done"), "1.2": ("Setup", 1, "5 min", "Done"), "1.3": ("Setup", 1, "10 min", "Done"),
    "1.4": ("Setup", 1, "10 min", "Done"), "1.5": ("Setup", 2, "1 hour", "Done"), "1.6": ("Setup", 2, "1-2 hours", "Done"),
    "1.7": ("Setup", 1, "15 min", "Done"), "1.8": ("Setup", 1, "15 min", "Done"), "1.9": ("Setup", 2, "1 hour", "Done"),
    "1.10": ("Setup", 1, "5 min", "Done"), "1.11": ("Setup", 2, "1 hour", "Done"), "1.12": ("Setup", 1, "As needed", "Reference"),
    "1.13": ("Setup", 1, "Reference", "Reference"),
    "2.1": ("Game", 5, "Months", "Done, awaiting playtest"), "2.2": ("Game", 5, "Months", "Done"),
    "2.3": ("Game", 4, "Weeks", "Done"), "2.4": ("Game", 3, "Weeks", "Shelved (wall)"), "2.5": ("Game", 5, "Months", "Shelved"),
    "2.6": ("Game", 5, "Months", "Done, phase 2 open"), "2.7": ("Game", 4, "Weeks", "Wall"), "2.8": ("Game", 2, "Days", "Feasibility"),
    "2.9": ("Game", 4, "Weeks", "Done"), "2.10": ("Game", 5, "Months", "Done"), "2.11": ("Game", 2, "Days", "Done"),
    "2.12": ("Game", 4, "Weeks", "Done (template)"),
    "3.1": ("Server", 3, "Months", "Live"), "3.2": ("Server", 3, "Weeks", "Live"), "3.3": ("Server", 2, "Days", "Live"),
    "3.4": ("App", 4, "Months", "Public v0.9"),
    "4.1": ("PlayStation", 3, "Months", "Public V2.0"), "4.2": ("PlayStation", 5, "Years", "In progress"),
    "5.1": ("App", 5, "Months", "Public 1.0.21"), "5.2": ("App", 5, "Months", "In Ramses"), "5.3": ("App", 4, "Months", "Live page"),
    "5.4": ("App", 4, "Weeks", "Public v0.1.0"),
    "6.1": ("Web", 2, "Ongoing", "Live"), "6.2": ("Web", 3, "Days", "Live"), "6.3": ("Web", 3, "Days", "Live"),
    "6.4": ("Web", 3, "Weeks", "Live"), "6.5": ("Web", 3, "Weeks", "Live"), "6.6": ("Community", 2, "Days", "Live"),
    "6.7": ("Community", 1, "Hours", "Kit ready"),
    "7": ("Fortnite", 3, "Weeks", "Awaiting test map"),
    "8.1": ("Housekeeping", 1, "15 min", "Done"), "8.2": ("Housekeeping", 2, "Hours", "Done"), "8.3": ("Housekeeping", 1, "Reference", "Reference"),
    "A": ("Reference", 1, "Reference", "Reference"), "B": ("Reference", 1, "Reference", "Living"),
}

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def inline(t):
    """Escape, then apply inline markdown. Code spans are protected first."""
    codes = []
    def keep(m):
        codes.append("<code>" + html.escape(m.group(1)) + "</code>")
        return "\x00%d\x00" % (len(codes) - 1)
    t = re.sub(r"`([^`]+)`", keep, t)
    t = html.escape(t, quote=False)
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: '<a href="%s" rel="noopener">%s</a>' % (html.escape(m.group(2)), m.group(1)), t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)", r"<em>\1</em>", t)
    return re.sub("\x00(\\d+)\x00", lambda m: codes[int(m.group(1))], t)

LIST_RE = re.compile(r"^(\s*)([-*]|\d+\.)\s+(.*)$")

def render(lines):
    """Render a block of markdown lines (no #/## headings) to HTML."""
    out, i, n = [], 0, len(lines)
    while i < n:
        ln = lines[i]
        if not ln.strip() or ln.strip() == "---":
            i += 1; continue
        if ln.startswith("```"):
            j = i + 1; buf = []
            while j < n and not lines[j].startswith("```"):
                buf.append(lines[j]); j += 1
            out.append('<pre class="gd-pre"><code>' + html.escape("\n".join(buf)) + "</code></pre>")
            i = j + 1; continue
        m = re.match(r"^(#{3,4})\s+(.*)$", ln)
        if m:
            lvl = len(m.group(1)); txt = m.group(2)
            out.append('<h%d class="gd-h%d" id="%%ID%%-%s">%s</h%d>' % (lvl, lvl, slug(txt)[:48], inline(txt), lvl))
            i += 1; continue
        if ln.startswith(">"):
            buf = []
            while i < n and lines[i].startswith(">"):
                buf.append(lines[i][1:].lstrip()); i += 1
            out.append('<aside class="gd-note">' + render(buf) + "</aside>")
            continue
        if ln.startswith("|"):
            rows = []
            while i < n and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            head, body = rows[0], [r for r in rows[1:] if not all(re.fullmatch(r":?-+:?", c) for c in r)]
            t = '<div class="gd-tablewrap"><table class="gd-table"><thead><tr>' + "".join("<th>%s</th>" % inline(c) for c in head) + "</tr></thead><tbody>"
            t += "".join("<tr>" + "".join("<td>%s</td>" % inline(c) for c in r) + "</tr>" for r in body)
            out.append(t + "</tbody></table></div>")
            continue
        if LIST_RE.match(ln):
            j = i; buf = []
            while j < n and (LIST_RE.match(lines[j]) or (lines[j].startswith("  ") and lines[j].strip()) or (not lines[j].strip() and j + 1 < n and (LIST_RE.match(lines[j + 1]) or lines[j + 1].startswith("  ")))):
                buf.append(lines[j]); j += 1
            out.append(render_list(buf)); i = j; continue
        buf = []
        while i < n and lines[i].strip() and not LIST_RE.match(lines[i]) and not lines[i].startswith(("|", ">", "```", "#")):
            buf.append(lines[i].strip()); i += 1
        if buf:
            out.append("<p>" + inline(" ".join(buf)) + "</p>")
        else:
            i += 1
    return "\n".join(out)

def render_list(lines):
    """Nested list from indented lines. Ordered lists get step checkboxes in the page script."""
    lines = [l for l in lines if l.strip()]
    base = len(lines[0]) - len(lines[0].lstrip())
    m0 = LIST_RE.match(lines[0]); ordered = m0.group(2)[0].isdigit()
    items, cur = [], None
    for l in lines:
        ind = len(l) - len(l.lstrip()); m = LIST_RE.match(l)
        if m and ind == base:
            cur = [m.group(3), []]; items.append(cur)
        elif cur is not None:
            cur[1].append(l[base + 3:] if ind >= base + 3 else l.strip())
    tag = "ol" if ordered else "ul"
    start = ""
    if ordered:
        first = int(m0.group(2)[:-1])
        if first != 1: start = ' start="%d"' % first
    h = "<%s%s>" % (tag, start)
    for text, sub in items:
        inner = inline(text)
        if sub:
            subtxt = [s for s in sub]
            if any(LIST_RE.match(s) for s in subtxt):
                inner += render(subtxt)
            else:
                inner += "<p>" + inline(" ".join(s.strip() for s in subtxt)) + "</p>"
        h += "<li>" + inner + "</li>"
    return h + "</%s>" % tag

def plain(md):
    t = re.sub(r"[`*>|#]", " ", md)
    t = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", t)
    return re.sub(r"\s+", " ", t).strip()

def main():
    src = open(SRC, encoding="utf-8").read().replace("\r\n", "\n")
    lines = src.split("\n")
    title = lines[0].lstrip("# ").strip()
    parts, sections, glossary = [], [], []
    part = None; sec = None

    def close():
        nonlocal sec
        if sec is None: return
        body = sec.pop("_lines")
        while body and not body[-1].strip(): body.pop()
        md = "\n".join(body)
        lead = {}
        for key in ("Motive / goal", "Brief description"):
            mm = re.search(r"\*\*" + re.escape(key) + r"\.\*\*\s*(.+)", md)
            if mm: lead[key] = plain(mm.group(1))
        sec["motive"] = lead.get("Motive / goal", ""); sec["brief"] = lead.get("Brief description", "")
        sec["html"] = render(body).replace("%ID%", sec["id"])
        sec["words"] = len(plain(md).split())
        k, d, size, status = META.get(sec["num"], ("Other", 2, "", ""))
        sec.update(kind=k, difficulty=d, size=size, status=status)
        if sec["num"] == "0.3":
            topic = None
            for l in body:
                h = re.match(r"^###\s+(.*)$", l)
                if h: topic = h.group(1).strip(); continue
                g = re.match(r"^- \*\*(.+?):\*\*\s*(.+)$", l)
                if g: glossary.append({"term": g.group(1).strip(), "def": inline(g.group(2).strip()), "topic": topic})
        sections.append(sec); sec = None

    def new_sec(num, name, partid):
        return {"id": "s-" + slug(num), "num": num, "title": name, "part": partid, "_lines": []}

    skip_contents = False
    for l in lines[1:]:
        m1 = re.match(r"^# (.*)$", l); m2 = re.match(r"^## (.*)$", l)
        if m1:
            close(); skip_contents = False
            name = m1.group(1).strip()
            mp = re.match(r"^(Part (\d+)|Appendix ([A-Z]))\.\s*(.*)$", name)
            num = mp.group(2) or mp.group(3) if mp else name
            part = {"id": "p-" + slug(num), "num": num, "title": mp.group(4) if mp else name, "label": (mp.group(1) if mp else name)}
            parts.append(part)
            # A part with no ## sections (Part 7, appendices) becomes one section of its own.
            sec = new_sec(num, part["title"], part["id"])
            continue
        if m2:
            name = m2.group(1).strip()
            if name.startswith("Contents"):
                close(); skip_contents = True; continue
            skip_contents = False
            if part is None:
                close()
                part = {"id": "p-intro", "num": "", "title": "Before you start", "label": "Before you start"}
                parts.append(part)
                sec = new_sec("intro", name, part["id"]); continue
            # Drop the placeholder section the part heading opened, if it has nothing but a lead-in.
            if sec is not None and sec["num"] == part["num"]:
                intro = [x for x in sec["_lines"] if x.strip() and x.strip() != "---"]
                if intro: part["intro"] = render(intro)
                sec = None
            else:
                close()
            ms = re.match(r"^(\d+\.\d+)\s+(.*)$", name)
            sec = new_sec(ms.group(1) if ms else slug(name), ms.group(2) if ms else name, part["id"])
            continue
        if skip_contents: continue
        if sec is None:
            if part is None:  # the opening paragraphs above the first heading
                continue
            sec = new_sec(part["num"], part["title"], part["id"])
        sec["_lines"].append(l)
    close()

    intro_lines = []
    for l in lines[1:]:
        if l.startswith("## "): break
        intro_lines.append(l)
    data = {
        "title": title,
        "updated": (re.search(r"Last full sweep:\s*([0-9-]+)", src) or [None, ""])[1],
        "intro": render([l for l in intro_lines if l.strip() != "---"]),
        "parts": [{k: v for k, v in p.items()} for p in parts],
        "sections": sections,
        "glossary": glossary,
    }
    js = "/* Generated by tools/make-guide.py from guide/HOW_TO_GUIDE.md. Do not edit by hand. */\nwindow.GUIDE = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    open(OUT, "w", encoding="utf-8").write(js)
    print("guide-data.js: %d parts, %d sections, %d glossary terms, %d KB" % (len(parts), len(sections), len(glossary), len(js) // 1024))

if __name__ == "__main__":
    sys.exit(main())
