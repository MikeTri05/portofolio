# Isi portofolio: rancangan singkat

Tanggal: 2026-12-10. Disetujui pemilik.

## Tujuan

Hapus semua placeholder `[...]`. Setiap proyek yang tampil punya cerita yang benar dan bisa dibuktikan, untuk perekrut kerja dan calon klien Khaa Works.

Bukan tujuan sekarang: perubahan tampilan, bagian Services, screenshot Digital Invitation. Itu tahap berikutnya.

## Pendekatan

Hanya satu cara yang masuk akal: ubah file data yang sudah ada (`src/data/projects.js`, `src/data/site.js`) plus sedikit kode untuk menampilkan kepanjangan judul. Tidak ada halaman atau library baru.

Aturan dari pemilik: jangan sebut siapa atau berapa orang yang mengerjakan proyek.

## Perubahan

### RED (slug tetap `reliable-emergency-donor`)

- `title: 'RED'`, field baru `fullName: 'Reliable Emergency Donor'`, tampil di bawah judul halaman detail saja.
- `status: 'Completed'`
- `role: 'Mobile developer: app design, development and testing'`
- `tech: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore']`
- summary: An Android app for the Indonesian Red Cross (PMI) in Hiliweto Gido Village, Nias. It sends donors schedule reminders by push notification and replaces the paper donor card with a digital one.
- briefing: PMI in Hiliweto Gido runs regular blood drives, but turnout swings widely: 387 donors in October 2023, only 135 in December 2024. Field observation in 2025 pointed to three causes. Drive schedules spread slowly and unevenly because everything is announced by hand. Paper donor cards get lost or damaged, so donation history is hard to track. And few people donate on a regular basis.
- objectives:
  - Event reminders: Donors tap "Remind me" to get a notification the day before a drive, and PMI staff can send a reminder to registered donors.
  - 90-day rest notice: Once a donation is recorded, the donor is automatically notified when they can donate again.
  - Digital donor card: A unique card ID, verified by PMI staff, showing the donor's blood type.
  - Donation history: Every past donation and the number of blood bags given.
  - Admin dashboard: PMI staff manage events, record donors and blood bags, track stock per blood type, and verify accounts.
- result: Every black-box test scenario passed. In an ISO/IEC 25010 evaluation, 11 real users (7 donors and 4 PMI staff) rated the app 97.58% across usability, performance, reliability, security and compatibility.
- cover: `/img/projects/red-home.png` (layar Beranda, sumber `D:\Data Michael\PROJECT\Beranda RED.png`).
- gallery: `/img/projects/red-splash.png` (sumber `D:\Data Michael\PROJECT\logo RED.png`).

### Digital Invitation

- briefing: Khaa Works is my first step into running my own business. I started with digital invitations because every wedding and event needs one, and I can build, host and deliver the whole thing myself, from template to live link.
- result: Live at undangan.khaaworks.com and ready to take its first clients.

### DompetKu

- `status: 'Completed'`
- summary: A money tracker for everyday income and expenses. Works fully offline, and syncs to the cloud once you sign in.
- `tech: ['Flutter', 'Dart', 'Drift (SQLite)', 'Riverpod', 'Firebase']`
- briefing: Plenty of people still track their money with pen and paper. I'm building DompetKu for them, and for anyone who wants their finances in order: a simple everyday app to record income and expenses without the notebook.
- objectives:
  - Track income and expenses: Log every transaction by category in a few taps.
  - Budgets and recurring transactions: Set monthly budgets, and let regular bills record themselves.
  - Stats and charts: See where the money goes each month at a glance.
  - Offline first, cloud sync: Data lives on the phone and syncs with Firebase when you're signed in.
  - Export and backup: PDF reports, Excel-ready CSV, and backup files you can restore anytime.
  - Daily reminder: A gentle nudge to log today's spending.
- result: Complete. Every feature works, both offline and with cloud sync.
- cover: `/img/projects/dompetku-home.png` (sumber `D:\Data Michael\PROJECT\Dashboard D.png`).

### KhaaBot

Disembunyikan: blok datanya dipindah ke komentar di `projects.js`, siap diaktifkan lagi.

### Skills: Software Quality (`site.js`)

text: Software testing, SDLC and requirement analysis. For my thesis I evaluated a real app against ISO/IEC 25010 and black-box testing.

### Gambar

Simpan sebagai PNG di `public/img/projects/` (tidak ada alat konversi webp; file sudah 21–78 KB). Jangan pakai screenshot skripsi yang memuat data pribadi (email, nomor HP, nama pendonor).

## Verifikasi

`npm run build` lolos. Cek halaman depan dan tiga halaman detail di dev server: tidak ada `[`, gambar tampil, kepanjangan RED tampil hanya di detail.
