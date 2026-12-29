# KHAA — Portofolio Michael Tri Patriot Zai

Portofolio bertema game open-world. Dibangun dengan React + Vite, tayang di me.khaaworks.com lewat Vercel.

## Menjalankan di komputer

```
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya http://localhost:5173).

## Mengubah isi

Semua teks ada di dua file, kamu tidak perlu menyentuh kode tampilan:

- `src/data/site.js`: profil, kontak, kemampuan, peralatan (tools), riwayat, tip layar loading.
- `src/data/projects.js`: daftar proyek. Setiap proyek otomatis punya halaman `/missions/<slug>`.

Seluruh teks website berbahasa Inggris. Teks dalam `[kurung siku]` adalah placeholder yang perlu diganti (tulis dalam bahasa Inggris).

## Gambar

- Foto dan latar ada di `public/img/`.
- Screenshot proyek: taruh di `public/img/projects/`, lalu tulis path-nya di `cover` atau `gallery` pada `projects.js`, misalnya `'/img/projects/pmi-1.webp'`.
- Mau ganti latar? Timpa `bg-misi.webp`, `bg-riwayat.webp`, atau `bg-telepon.webp` dengan nama yang sama.

## Fitur

- Layar loading (sekali per kunjungan, bisa dilewati)
- Menu jeda: tombol Esc atau ☰
- Minimap di pojok kanan bawah, klik titik untuk lompat
- Aktivitas GitHub diambil otomatis dari akun di `site.js`
- Halaman detail proyek (/missions/<slug>) dengan rekomendasi misi lainnya dan misi berikutnya

## Update website

Commit dan Sync di VS Code. Vercel membangun ulang otomatis dalam sekitar satu menit.
