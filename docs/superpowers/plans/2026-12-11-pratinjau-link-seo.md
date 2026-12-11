# Pratinjau Link dan SEO Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Per-page link-preview meta, sitemap, robots, and a real 404, generated at build time.

**Architecture:** Pure string functions in `scripts/seo.mjs` (unit-tested with `node:test`); `scripts/prerender.mjs` does the file I/O after `vite build`, writing `dist/missions/<slug>.html`, `dist/404.html`, `dist/sitemap.xml`, `dist/robots.txt`. Vercel serves them via `cleanUrls`.

**Tech Stack:** Node 24 ESM (`"type": "module"`), `node:test`, `node:assert/strict`, Vite 6, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-11-pratinjau-link-seo-design.md`

## Global Constraints

- No new dependencies.
- Site origin: `https://khaaworks.com`. Preview image for every page: `https://khaaworks.com/img/og.jpg`.
- Project page title: `<title> | Khaa`. Description: summary, or `<title> (<fullName>): <summary>` when `fullName` exists.
- Home: `og:site_name` = `Khaa`, `og:title` = `Khaa | Michael Tri Patriot Zai`.
- Escape `&`, `<`, `>`, `"` in every value written into HTML/XML.
- Work continues on branch `rapikan-kecil` (holds one unpushed small-fix commit). Never stage `src/App.jsx` (owner's edit).

## Review Focus

1. Summary text containing `"` or `&` (e.g. RED's `"Remind me"` is in objectives, apostrophes in DompetKu copy) must not break the meta attribute. Test in Task 1.
2. A project without `fullName` must not produce `undefined` or `()` in the description. Test in Task 1.
3. Nested page `dist/missions/x.html` must still load assets: Vite emits absolute `/assets/...` paths; check in Task 2.
4. Template tags must each be replaced exactly once; a missing tag must fail loudly, not ship a page with the home meta. Test in Task 1.
5. Client-side navigation from a prerendered page (e.g. `/missions/dompetku` then "Next mission") must keep working: React router reads the URL, not the file. Check after deploy in Task 3.

---

### Task 1: Pure SEO helpers

**Files:**
- Create: `scripts/seo.mjs`, `scripts/seo.test.mjs`
- Modify: `package.json` (add `"test": "node --test scripts/"`)

**Interfaces:**
- Produces:
  - `SITE = 'https://khaaworks.com'`
  - `escapeHtml(s: string) -> string`
  - `projectMeta(project) -> { title: string, description: string, url: string }`
  - `applyMeta(html: string, { title, description, url }) -> string` — replaces `<title>`, `meta[name=description]`, `og:title`, `og:description`, `og:url`, `link[rel=canonical]` contents; throws `Error` naming the tag if any is not found exactly once.
  - `addNoindex(html: string) -> string` — inserts `<meta name="robots" content="noindex" />` before `</head>`.
  - `buildSitemap(urls: string[]) -> string`
  - `ROBOTS_TXT: string`

- [ ] **Step 1: Write failing tests** in `scripts/seo.test.mjs`:
  - `escapeHtml('a & "b" <c>')` → `'a &amp; &quot;b&quot; &lt;c&gt;'`
  - `projectMeta({slug:'reliable-emergency-donor', title:'RED', fullName:'Reliable Emergency Donor', summary:'X.'})` → `{ title:'RED | Khaa', description:'RED (Reliable Emergency Donor): X.', url:'https://khaaworks.com/missions/reliable-emergency-donor' }`
  - `projectMeta({slug:'dompetku', title:'DompetKu', summary:'Y.'}).description` → `'Y.'` (no `undefined`, no `()`)
  - `applyMeta(TEMPLATE, {title:'T "q"', description:'D & E', url:'https://khaaworks.com/missions/x'})` where `TEMPLATE` is a minimal head with all six tags: output contains `<title>T &quot;q&quot;</title>`, `og:title" content="T &quot;q&quot;"`, `content="D &amp; E"` twice, `og:url" content="https://khaaworks.com/missions/x"`, `rel="canonical" href="https://khaaworks.com/missions/x"`.
  - `applyMeta('<head></head>', {...})` throws with message matching `/og:title|title/`.
  - `addNoindex('<head></head>')` contains `name="robots" content="noindex"` before `</head>`.
  - `buildSitemap(['https://khaaworks.com/'])` starts with `<?xml`, contains `<loc>https://khaaworks.com/</loc>`.
  - `ROBOTS_TXT` contains `Sitemap: https://khaaworks.com/sitemap.xml`.
- [ ] **Step 2:** `npm test` → FAIL (module not found).
- [ ] **Step 3:** Implement `scripts/seo.mjs` with the signatures above. `applyMeta` uses one regex per tag matched against the exact attribute order in `index.html`.
- [ ] **Step 4:** `npm test` → all PASS.
- [ ] **Step 5:** Commit `scripts/seo.mjs scripts/seo.test.mjs package.json`: "Tambah fungsi meta, sitemap, dan robots untuk pratinjau link"

### Task 2: Prerender script, home meta, Vercel config

**Files:**
- Create: `scripts/prerender.mjs`
- Modify: `index.html` (og:site_name `Khaa`, og:title `Khaa | Michael Tri Patriot Zai`, add `<link rel="canonical" href="https://khaaworks.com/" />`)
- Modify: `package.json` (`"build": "vite build && node scripts/prerender.mjs"`)
- Modify: `vercel.json` → `{ "cleanUrls": true }`

**Interfaces:**
- Consumes: everything Task 1 produces; `projects` from `src/data/projects.js` (plain ESM, importable by Node).

- [ ] **Step 1:** Edit `index.html` as above. `npm test` still PASS.
- [ ] **Step 2:** Write `scripts/prerender.mjs`: read `dist/index.html`; for each project write `dist/missions/<slug>.html` = `applyMeta(template, projectMeta(p))`; write `dist/404.html` = `addNoindex(template)`; write `dist/sitemap.xml` from `[SITE + '/', ...project urls]`; write `dist/robots.txt` = `ROBOTS_TXT`. Log one line per file.
- [ ] **Step 3:** Update `build` script and `vercel.json`.
- [ ] **Step 4:** `npm run build` → succeeds, logs 4 mission files + 404 + sitemap + robots.
- [ ] **Step 5:** Verify: `grep -o '<title>[^<]*' dist/missions/*.html` shows `RED | Khaa`, `DompetKu | Khaa`, `Digital Invitation | Khaa`, `Khaa Portfolio | Khaa`; `grep -c '/assets/' dist/missions/dompetku.html` ≥ 1 and paths start with `/assets/`; `dist/404.html` has noindex; `dist/index.html` has `og:title" content="Khaa | Michael Tri Patriot Zai"`; `npm run lint` clean.
- [ ] **Step 6:** Commit `scripts/prerender.mjs index.html package.json vercel.json`: "Buat halaman per proyek, sitemap, robots, dan 404 saat build"

### Task 3: Verify after deploy (owner approves push first)

- [ ] **Step 1:** After the owner approves merge + push and Vercel finishes: `curl -s -o /dev/null -w "%{http_code}"` → `/missions/dompetku` 200, `/missions/tidak-ada` 404, `/sitemap.xml` 200, `/robots.txt` 200, `/` 200.
- [ ] **Step 2:** `curl -s https://khaaworks.com/missions/reliable-emergency-donor | grep og:title` → `RED | Khaa`.
- [ ] **Step 3:** If `cleanUrls` misbehaves (any expected 200 is 404), restore a narrow rewrite `{ "source": "/missions/:slug", "destination": "/missions/:slug.html" }` and recheck; report.
