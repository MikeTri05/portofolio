# Profile section, flat missions, career fix

## Why
The main visitor is an HR recruiter. Before the projects, they should see who Michael is: education, languages, certificates. Source: CV (`d:\CV_Michael Tri Patriot Zai.pdf`).

## Goals
- New `#profile` section between the hero and Missions.
- Missions: no pinned main mission; all projects as equal cards.
- Career matches the CV.

## Non-goals / anti-goals
- No home address, phone number or birth date on the public site.
- Origin is "Medan, North Sumatra" only. Do not mention Hiliweto Gido or Nias as origin
  (RED's own case study keeps its client name, that is project fact).

## Approaches
1. Separate "About" page: one more click, HR may never open it. Rejected.
2. Long-form story section: reads well for clients, slow to scan for HR. Rejected.
3. **Chosen**: a "character sheet" section on Home, data-driven from `src/data/site.js`, styled like the existing sections. Fast to scan, fits the game theme.

## Design
### Profile (`#profile`, title "Profile", sub "Character sheet")
- Bio: name, "Medan, North Sumatra", one line "Informatics graduate, open to work". Languages: Indonesian (native), English (good).
- Education: S1 Informatics, Universitas Mikroskil, 2022 – 2026; SMA Negeri Unggulan Sukma Nias, 2019 – 2022. SD and SMP left out.
- Achievements: 6 certificates (Red Hat RH124, HCIA-AI V3.5, HCIA-Datacom, Asah React & Back-End with AI, AWS Cloud & Gen AI via Dicoding, UiPath Agentic Automation), then a line "+16 more certificates from Dicoding, Huawei, Google and others" with a "See all on LinkedIn" link.
- Off-duty: Gym · Badminton · Music, small, at the bottom.
- Added to minimap (`SECTIONS`) and pause menu.

### Missions
- Remove the `main-mission` block. All projects in `side-grid side-grid--three`.
- Card tag becomes "Mission · <status>" (no main/side word), on cards and the detail page.

### Career (newest first, 4 entries, 4-column grid on desktop)
- Lecturer Assistant · Universitas Mikroskil · Sep 2025 – Present
- Independent Study · Asah by Dicoding, React & Back-End with AI · Aug 2025 – Jan 2026
- Marketing Staff · Mikroskil Esport · Nov 2022 – Jan 2025
- Moonton Student Leader Ambassador (MSL A) · during high school · 2020 – 2022

## Left to the builder
Exact CSS, colours from the existing palette, responsive breakpoints matching current ones.
