# Profile Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an HR-facing Profile section before Missions, flatten Missions into equal cards, and fix Career to match the CV.

**Architecture:** All content is data in `src/data/site.js`; `src/pages/Home.jsx` renders it; styles go in `src/styles.css` using existing tokens and breakpoints (1100px, 860px). Data rules are pinned by a `node:test` file next to the existing ones.

**Tech Stack:** React 18, Vite, react-router-dom 6, plain CSS, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-16-profile-section-design.md`

## Global Constraints

- Site copy in English. Code comments in Indonesian, matching the repo.
- Origin text exactly `Medan, North Sumatra`. No `Hiliweto`, `Nias` as origin, no address, phone or birth date in `profile*` data.
- Career role text exactly `Lecturer Assistant` (not "Teaching Assistant").
- Colours only from existing `tint-*` / `line-*` names: pink, aqua, sun, orange, lilac.

## Review Focus

- Phone width (≤860px): profile columns and the 4-item career grid must stack to one column, nothing overflows.
- `prefers-reduced-motion`: new section adds no animation outside the existing reduced-motion rule.
- Detail page tag: RED's detail page must no longer say "main mission".
- Minimap and pause menu: "Profile" jumps to `#profile` and the active highlight follows scroll.
- Prerender: `pnpm build` still emits every `dist/missions/*.html`.

---

### Task 1: Profile and career data

**Files:**
- Modify: `src/data/site.js` (`timeline`, new exports)
- Test: `scripts/site-data.test.mjs` (create)

**Interfaces:**
- Produces: `profileSheet: { origin: string, headline: string, languages: {name, level}[], education: {degree, school, period}[], hobbies: string[] }`, `certificates: { shown: {name, issuer}[], moreCount: number, moreText: string, allHref: string }`, `timeline` items unchanged shape `{chapter, period, role, place, color}`.

- [ ] **Step 1: Write failing tests** in `scripts/site-data.test.mjs`:
  - `profileSheet.origin === 'Medan, North Sumatra'`; `JSON.stringify(profileSheet)` does not match `/Hiliweto|Nias|081|Sei Silau|2004/` (school name "Sukma Nias" lives in `education`, so test `origin` and `headline` only for `Nias`).
  - `profileSheet.education.length === 2`, first school `Universitas Mikroskil`, period `2022 – 2026`; second `SMA Negeri Unggulan Sukma Nias`, `2019 – 2022`.
  - `certificates.shown.length === 6`; `certificates.moreCount === 16`; `certificates.allHref` starts with `https://linkedin.com/in/michael-zai`.
  - `timeline.map(t => t.role)` deep-equals `['Lecturer Assistant', 'Independent Study', 'Marketing Staff', 'Moonton Student Leader Ambassador (MSL A)']`; periods `['Sep 2025 – Present', 'Aug 2025 – Jan 2026', 'Nov 2022 – Jan 2025', '2020 – 2022']`.
- [ ] **Step 2:** `pnpm test` → FAIL (exports missing).
- [ ] **Step 3: Implement** in `site.js`. Values: headline `Informatics graduate, open to work`; languages Indonesian (Native), English (Good); hobbies Gym, Badminton, Music; certificates Red Hat System Administration I (RH124) · Red Hat, HCIA-AI V3.5 · Huawei, HCIA-Datacom V1.0 · Huawei, React & Back-End with AI · Asah by Dicoding, Cloud and Gen AI on AWS · Dicoding, Agentic Automation · UiPath; moreText `16 more certificates from Dicoding, Huawei, Google and others.`; places: `Universitas Mikroskil`, `Asah by Dicoding · React & Back-End with AI`, `Mikroskil Esport`, `Moonton · during high school`. Chapters numbered 1–4 newest first.
- [ ] **Step 4:** `pnpm test` → all PASS.
- [ ] **Step 5: Commit** `Tambah data profil, sertifikat, dan perbaiki karier sesuai CV`.

### Task 2: Profile section, flat missions, nav

**Files:**
- Modify: `src/pages/Home.jsx`, `src/components/ProjectCard.jsx:19`, `src/pages/ProjectDetail.jsx:39`, `src/components/PauseMenu.jsx` (`items`), `src/styles.css`

**Interfaces:**
- Consumes: `profileSheet`, `certificates`, `timeline` from Task 1.

- [ ] **Step 1:** `Home.jsx`: add `{ id: 'profile', label: 'Profile' }` to `SECTIONS` after `top`; render `<section id="profile" className="container block">` with `SectionTitle sub="Character sheet"` → Profile, containing `.sheet` grid: `.sheet__bio` (name, origin, headline, languages), `.sheet__edu` (education list), `.sheet__certs` (chips + more line + link `See all on LinkedIn ↗`, `target="_blank" rel="noreferrer"`), `.sheet__off` (hobbies joined by ` · `). Hero "Start mission" button unchanged.
- [ ] **Step 2:** `Home.jsx`: remove the `main-mission` article and the `main`/`side` split; render all `projects` in `side-grid side-grid--three`. Remove unused `LiveButton`/`Link` imports if no longer used.
- [ ] **Step 3:** Tag text becomes `Mission · {status}` in `ProjectCard.jsx` and `ProjectDetail.jsx`.
- [ ] **Step 4:** `PauseMenu.jsx`: add `{ label: 'Profile', to: '/#profile' }` after Map.
- [ ] **Step 5:** `styles.css`: `.sheet` 2 columns (bio | education), certs and off-duty full width; `.timeline` to `repeat(4, …)`, 2 columns under 1100px; add `.sheet` to the existing 860px one-column rule. Delete `.main-mission*` rules.
- [ ] **Step 6: Verify:** `pnpm lint` clean, `pnpm test` pass, `pnpm build` lists all 6 `dist/missions/*.html`. Screenshot `/` at 1440px and 390px (dev server) and check Review Focus items.
- [ ] **Step 7: Commit** `Tambah bagian Profile, misi sejajar, dan menu Profile`.
