# Pratinjau link dan SEO: rancangan singkat

Tanggal: 2026-12-11. Disetujui pemilik (pendekatan A).

## Tujuan

Link yang dibagikan ke WhatsApp atau LinkedIn menampilkan judul dan deskripsi halaman yang dibagikan, bukan judul umum situs. Google menemukan semua halaman proyek. Alamat yang tidak ada mendapat status 404 sungguhan.

Bukan tujuan: render isi halaman di server, gambar pratinjau per proyek.

## Pendekatan

Dipertimbangkan:
- **A (dipilih): HTML per halaman saat build.** Skrip Node setelah `vite build` menulis file HTML per proyek dengan meta sendiri, plus sitemap dan robots. Tanpa library baru, kode React tidak berubah.
- B: render penuh (vite-ssg atau Next.js). Ditolak: efek loading screen, minimap dan parallax harus diubah agar aman di server; terlalu besar untuk 4 proyek.
- C: Edge Middleware Vercel. Ditolak: terikat Vercel, lebih sulit diuji, hasil sama dengan A.

## Rancangan

- `package.json`: `"build": "vite build && node scripts/prerender.mjs"`, `"test": "node --test"`.
- `scripts/prerender.mjs` membaca `dist/index.html` sebagai template dan `src/data/projects.js`.
- Untuk setiap proyek, tulis `dist/missions/<slug>.html`:
  - `<title>` dan `og:title`: `<title> | Khaa` (sama dengan judul tab di `ProjectDetail.jsx`).
  - `description` dan `og:description`: summary proyek. Jika ada `fullName`: `<title> (<fullName>): <summary>`.
  - `og:url` dan `<link rel="canonical">`: `https://khaaworks.com/missions/<slug>`.
  - `og:image` tetap `https://khaaworks.com/img/og.jpg`.
- Halaman depan (`index.html`): `og:site_name` dan `og:title` dari "KHAA" menjadi "Khaa" (`Khaa | Michael Tri Patriot Zai`), tambah canonical `https://khaaworks.com/`.
- `dist/sitemap.xml`: `/` dan setiap `/missions/<slug>`.
- `dist/robots.txt`: izinkan semua, baris `Sitemap: https://khaaworks.com/sitemap.xml`.
- `dist/404.html`: template dengan `<meta name="robots" content="noindex">`. Aplikasi React menampilkan halaman NotFound seperti sekarang.
- `vercel.json`: hapus rewrite catch-all, pakai `"cleanUrls": true`.
- Nilai teks yang dimasukkan ke HTML di-escape (`&`, `<`, `>`, `"`).
- Uji fungsi murni dengan `node:test`, tanpa dependensi baru.

## Risiko

Perilaku Vercel untuk `cleanUrls` dan `404.html` hanya bisa dipastikan setelah deploy: cek `/missions/dompetku` (200), `/missions/tidak-ada` (404), `/sitemap.xml`, dan meta di HTML mentah dengan curl.
