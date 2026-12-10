# Isi Portofolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace every `[...]` placeholder with the approved copy, add RED's full name, hide KhaaBot, and add project screenshots.

**Architecture:** Content lives in `src/data/projects.js` and `src/data/site.js`; pages read it. One new optional project field, `fullName`, rendered only on the detail page. Images are static files under `public/img/projects/`.

**Tech Stack:** React 18, Vite 6, react-router. No test runner in the repo; verification is `npm run build`, a grep for leftover placeholders, and a look in the dev server.

**Spec:** `docs/superpowers/specs/2026-12-10-isi-portofolio-design.md` — all copy below comes from it verbatim; copy it from there, character for character.

## Global Constraints

- All site text in English; copy is exactly the spec's.
- Never mention who or how many people worked on a project.
- No new dependencies.
- RED slug stays `reliable-emergency-donor`.
- Work on branch `isi-portofolio`, not `main`.

## Review Focus

1. A Completed project with no `live` link (RED, DompetKu) currently shows a "Soon" chip, which reads as "not finished". Expected: no live chip at all for `status === 'Completed'` and empty `live`. Pinned in Task 2.
2. `fullName` missing on other projects must render nothing (no empty element). Pinned in Task 2.
3. Home's main mission card and the side cards must not show `fullName` (spec: detail page only). Checked in Task 4.
4. Image paths are case-sensitive on Vercel (Linux). Expected: lowercase names, exact match between file and `projects.js`. Checked in Task 4 build + preview.
5. KhaaBot hidden must not break "Next mission" cycling or the counts on Home. Checked in Task 4.

---

### Task 1: Project images

**Files:**
- Create: `public/img/projects/red-home.png` (copy of `D:\Data Michael\PROJECT\Beranda RED.png`)
- Create: `public/img/projects/red-splash.png` (copy of `D:\Data Michael\PROJECT\logo RED.png`)
- Create: `public/img/projects/dompetku-home.png` (copy of `D:\Data Michael\PROJECT\Dashboard D.png`)

**Interfaces:**
- Produces: paths `/img/projects/red-home.png`, `/img/projects/red-splash.png`, `/img/projects/dompetku-home.png` used by Task 3.

Deviation from spec, builder's call: keep PNG. No webp converter is installed (no cwebp, ImageMagick, ffmpeg, PIL, sharp) and the files are already 21–78 KB.

- [ ] **Step 1:** `git checkout -b isi-portofolio`, then copy the three files with the names above.
- [ ] **Step 2:** `ls -la public/img/projects` shows three files, each under 100 KB.
- [ ] **Step 3:** Commit: `git add public/img/projects && git commit -m "Tambah screenshot RED dan DompetKu"`

### Task 2: Detail page shows `fullName`; Completed projects without a link show no chip

**Files:**
- Modify: `src/pages/ProjectDetail.jsx` (hero, after `<h1 className="detail-hero__title">`)
- Modify: `src/components/ProjectCard.jsx` (`LiveButton`)
- Modify: `src/styles.css` (next to `.detail-hero__title`, line ~214)

**Interfaces:**
- Consumes: optional `project.fullName: string`.
- Produces: `.detail-hero__full` class.

- [ ] **Step 1:** In `ProjectDetail.jsx`, render `{p.fullName && <p className="detail-hero__full">{p.fullName}</p>}` right after the `<h1>`.
- [ ] **Step 2:** In `styles.css`, add `.detail-hero__full` styled as a small uppercase subtitle under the skewed title (letter-spacing, muted/pink tone consistent with existing tags). Builder's choice of exact values.
- [ ] **Step 3:** In `LiveButton`, when `!project.live && project.status === 'Completed'`, return `null`. Keep "Soon" for other statuses.
- [ ] **Step 4:** `npm run build` succeeds.
- [ ] **Step 5:** Commit: `git commit -am "Tampilkan kepanjangan judul di detail; sembunyikan Soon untuk proyek selesai"`

### Task 3: Content

**Files:**
- Modify: `src/data/projects.js`
- Modify: `src/data/site.js` (Software Quality skill `text`)

**Interfaces:**
- Consumes: image paths from Task 1, `fullName` from Task 2.

- [ ] **Step 1:** RED block: set every field listed under "RED" in the spec (`title`, new `fullName`, `status`, `role`, `tech`, `summary`, `briefing`, 5 `objectives`, `result`, `cover: '/img/projects/red-home.png'`, `gallery: ['/img/projects/red-splash.png']`). Keep `slug`, `type`, `client`, `started`, `live: ''`, `repo: ''`, `color`.
- [ ] **Step 2:** Digital Invitation: `briefing`, `result` from spec.
- [ ] **Step 3:** DompetKu: `status`, `summary`, `tech`, `briefing`, 6 `objectives`, `result` from spec, `cover: '/img/projects/dompetku-home.png'`.
- [ ] **Step 4:** KhaaBot: move its whole object into a block comment below the array, headed `// Disembunyikan sampai KhaaBot dibuat. Pindahkan kembali ke dalam array untuk menampilkannya.`
- [ ] **Step 5:** Update the file's header comment line about `[kurung siku]` only if no placeholder remains (it still documents the convention; leave it).
- [ ] **Step 6:** `site.js`: Software Quality `text` from spec.
- [ ] **Step 7:** `grep -n "\[[A-Z]" src/data/projects.js src/data/site.js` returns only lines inside the KhaaBot comment.
- [ ] **Step 8:** Commit: `git commit -am "Isi lengkap proyek RED, Digital Invitation, DompetKu; sembunyikan KhaaBot"`

### Task 4: Verify in the browser

- [ ] **Step 1:** `npm run build` succeeds; `npm run lint` shows no new errors.
- [ ] **Step 2:** `npm run dev`, open `/`: main mission shows "RED", Completed, cover image, no "Soon" chip, no full name. Side cards: Digital Invitation, Khaa Portfolio, DompetKu (with cover, no "Soon"). No KhaaBot. Count line reads "4 projects".
- [ ] **Step 3:** Open `/missions/reliable-emergency-donor`: "Reliable Emergency Donor" under the title, 5 objectives, gallery with splash, outcome text. Tab title "RED | Khaa".
- [ ] **Step 4:** Open `/missions/dompetku` and `/missions/digital-invitation`: all copy present, no `[`.
- [ ] **Step 5:** `/missions/khaabot` shows the 404 page. "Next mission" from DompetKu goes to RED.
- [ ] **Step 6:** Stop dev server. Report to the owner; push and merge only on their request.
