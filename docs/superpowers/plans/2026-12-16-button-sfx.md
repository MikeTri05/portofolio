# Efek Suara Tombol Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bunyi klik pendek saat tombol diklik, mati secara default, dinyalakan lewat item `Sound` di pause menu.

**Architecture:** Modul `src/sfx.js` memegang setelan (`localStorage`) dan mensintesis bunyi dengan Web Audio API. `App.jsx` memasang satu listener klik global yang memutar bunyi untuk selector tombol. `PauseMenu.jsx` menampilkan toggle.

**Tech Stack:** React 18, Vite, Web Audio API, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-16-button-sfx-design.md`

## Global Constraints

- Tanpa dependency baru.
- Teks situs dalam bahasa Inggris (`Sound: Off`, `Sound: On`). Komentar kode dalam bahasa Indonesia.
- Kunci `localStorage` persis `khaa-sound`, nilai nyala persis `'on'`. Selain itu dianggap mati.
- Selector tombol persis `.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip`.
- `src/sfx.js` tidak menyentuh `window`, `localStorage`, atau `AudioContext` saat modul dimuat (prerender aman).
- Tidak ada error konsol bila Web Audio atau `localStorage` tidak tersedia / dilempar error.

## Review Focus

- `localStorage` melempar error (Safari private, storage diblokir): `isSoundOn()` mengembalikan `false`, `setSoundOn()` tidak crash. Dites di Task 1.
- Tidak ada `AudioContext` (browser lama, lingkungan Node): `playClick()` diam tanpa error. Dites di Task 1.
- Klik pada elemen di dalam tombol (mis. `<strong>` di dalam `.btn`) tetap berbunyi, karena pakai `closest`. Dicek manual di Task 2.
- Klik toggle `Sound` tidak menutup menu, dan fokus tetap terkurung di menu (Tab berputar termasuk toggle). Dicek manual di Task 2.
- Tidak berbunyi dua kali saat menyalakan suara (listener global + konfirmasi di toggle). Dicek manual di Task 2.

---

### Task 1: Modul `sfx.js`

**Files:**
- Create: `src/sfx.js`
- Test: `scripts/sfx.test.mjs`

**Interfaces:**
- Produces: `isSoundOn(): boolean`, `setSoundOn(on: boolean): void`, `playClick(): void`, `SFX_SELECTOR: string` (= `'.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip'`).

- [ ] **Step 1: Tulis tes gagal** di `scripts/sfx.test.mjs`. Pasang `globalThis.localStorage` tiruan (objek dengan `getItem`/`setItem` di atas `Map`) sebelum tiap tes; hapus `globalThis.AudioContext`.
  - `default is off`: storage kosong → `isSoundOn() === false`.
  - `remembers on`: `setSoundOn(true)` → `localStorage.getItem('khaa-sound') === 'on'` dan `isSoundOn() === true`; `setSoundOn(false)` → `isSoundOn() === false`.
  - `unknown value is off`: `setItem('khaa-sound', 'yes')` → `isSoundOn() === false`.
  - `storage errors are silent`: `getItem`/`setItem` melempar → `isSoundOn() === false`, `assert.doesNotThrow(() => setSoundOn(true))`.
  - `no Web Audio is silent`: tanpa `AudioContext` → `assert.doesNotThrow(() => playClick())`.
  - `selector`: `SFX_SELECTOR === '.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip'`.
- [ ] **Step 2:** `pnpm test` → FAIL (modul belum ada).
- [ ] **Step 3: Implementasi** `src/sfx.js`. `AudioContext` dibuat malas di `playClick()` dari `globalThis.AudioContext ?? globalThis.webkitAudioContext`, disimpan di variabel modul, `resume()` bila `suspended`. Bunyi: oscillator `square`, frekuensi 660 Hz naik ke 990 Hz dalam ~40 ms, gain mulai 0.05 lalu `exponentialRampToValueAtTime(0.0001)` di ~60 ms, `stop` di ~70 ms. Semua akses storage dan audio dalam `try/catch`.
- [ ] **Step 4:** `pnpm test` → semua PASS.
- [ ] **Step 5: Commit** `Tambah modul efek suara klik`.

### Task 2: Listener global dan toggle di pause menu

**Files:**
- Modify: `src/App.jsx` (efek baru setelah listener `keydown`)
- Modify: `src/components/PauseMenu.jsx` (`nav` pause menu)

**Interfaces:**
- Consumes: `isSoundOn`, `setSoundOn`, `playClick`, `SFX_SELECTOR` dari Task 1.

- [ ] **Step 1:** `App.jsx`: `useEffect` yang memasang `click` di `document`: bila `isSoundOn()` dan `e.target.closest?.(SFX_SELECTOR)`, panggil `playClick()`. Lepas listener saat unmount.
- [ ] **Step 2:** `PauseMenu.jsx`: state `soundOn` (awal dari `isSoundOn()`). Tombol `className="pause__item"` tepat setelah `Resume` dengan teks `Sound: {soundOn ? 'On' : 'Off'}`, `aria-pressed={soundOn}`, `style={{ '--i': 1 }}`; item lain yang setelahnya bergeser satu indeks. `onClick`: `setSoundOn(!soundOn)` lalu perbarui state; menu tidak ditutup. Jangan panggil `playClick()` di sini: React 18 menangani klik di root container, dan listener di `document` (fase bubble) berjalan sesudahnya dan membaca setelan baru. Hasilnya tepat satu bunyi saat menyalakan dan nol saat mematikan.
- [ ] **Step 3: Verifikasi:** `pnpm lint` bersih, `pnpm test` lolos, `pnpm build` menghasilkan keenam `dist/missions/*.html`. Di dev server: suara mati di kunjungan pertama; nyalakan lewat menu → satu bunyi; tombol hero, kartu misi, ☰, item menu berbunyi; link header/minimap/kontak senyap; reload → setelan tetap; matikan → tidak ada bunyi. Cek poin Review Focus yang manual.
- [ ] **Step 4: Commit** `Tambah efek suara tombol dengan toggle di pause menu`, lalu push ke `main`.
