# Efek Suara Tombol — Design

## Intent

Menambah nuansa game di portofolio: bunyi klik pendek saat pengunjung menekan tombol. Situs ini juga dibuka HR/recruiter, sering di kantor, jadi suara tidak boleh mengagetkan atau mengganggu.

## Goals

- Bunyi "tik" pendek dan pelan saat tombol diklik.
- Suara **mati secara default**. Pengunjung menyalakannya lewat item `Sound: Off` / `Sound: On` di pause menu.
- Pilihan diingat antar kunjungan (`localStorage`).

## Non-goals

- Suara hover, suara loading screen, musik latar.
- Suara di link teks header, titik minimap, kartu kontak, link inline.

## Anti-goals

- Suara yang bunyi tanpa pengunjung menyalakannya.
- Bunyi keras, panjang, atau ramai.
- Error di konsol bila browser tidak mendukung Web Audio atau memblokirnya.

## Approaches

1. **Web Audio API, bunyi disintesis** — tanpa file, tanpa dependency, bunyi bernuansa retro. **Dipilih** (oleh user): cocok dengan tema game, tanpa urusan lisensi.
2. File suara pendek di `public/sfx/` lewat `new Audio()` — bunyi bebas, tapi perlu file berlisensi CC0.
3. Library (`howler`, `use-sound`) — berlebihan untuk satu bunyi, menambah dependency.

## Design

- **`src/sfx.js`** (baru): `isSoundOn()`, `setSoundOn(on)` dengan kunci `localStorage` `khaa-sound` (nilai `'on'`; selain itu dianggap mati), dan `playClick()`. `AudioContext` dibuat malas pada klik pertama. Bunyi: oscillator ~60 ms, nada naik singkat, gain puncak sekitar 0.05 dengan fade-out. Semua dibungkus `try/catch`; tanpa dukungan Web Audio, `playClick()` diam.
- **`src/App.jsx`**: satu listener `click` di `document`. Bila `isSoundOn()` dan target `closest('.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip')`, panggil `playClick()`.
- **`src/components/PauseMenu.jsx`**: item tombol `Sound: Off` / `Sound: On` setelah `Resume`. Mengubah setelan tanpa menutup menu. Saat dinyalakan, bunyi klik langsung terdengar sebagai konfirmasi. Item ini ikut alur fokus (focus trap) yang sudah ada.

## Constraints

- Tanpa dependency baru. Komentar kode dalam bahasa Indonesia, teks situs dalam bahasa Inggris.
- `pnpm lint`, `pnpm test`, `pnpm build` (prerender) tetap lolos. `sfx.js` tidak boleh menyentuh `window`/`localStorage` saat modul dimuat, supaya prerender aman.

## Left to the builder

- Bentuk gelombang dan frekuensi persis, selama pendek dan pelan.
- Tes `node:test` untuk logika setelan (default mati, simpan/baca `'on'`) dengan `localStorage` tiruan.
