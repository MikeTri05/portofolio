// Daftar proyek (misi). Setiap proyek otomatis punya halaman: /missions/<slug>
//
// Cara menambah proyek: salin satu blok { ... }, ganti isinya, simpan.
// - live: link hasil deploy. Kosongkan ('') kalau belum online, tombolnya jadi "SOON".
//   Proyek berstatus 'Completed' tanpa link tidak menampilkan tombol sama sekali.
// - fullName (opsional): kepanjangan judul, tampil di bawah judul halaman detail saja.
// - repo: link GitHub. Kosongkan kalau repo-nya privat.
// - cover / gallery: taruh gambar di folder public/img/projects/ lalu tulis path-nya,
//   misalnya '/img/projects/pmi-1.webp'. Kosongkan kalau belum ada.
// - coverStack (opsional): beberapa gambar lebar yang ditumpuk dari atas ke bawah
//   di bingkai gambar halaman detail, menggantikan cover di halaman itu saja.
// - type: 'main' untuk misi utama (cuma satu), 'side' untuk misi sampingan.
// Teks dalam [kurung siku] adalah placeholder yang perlu kamu ganti (dalam bahasa Inggris).

export const projects = [
  {
    slug: 'reliable-emergency-donor',
    type: 'main',
    status: 'Completed',
    title: 'RED',
    fullName: 'Reliable Emergency Donor',
    client: 'PMI Hiliweto Gido Village, Nias',
    role: 'Mobile developer: app design, development and testing',
    started: 'October 2025',
    summary:
      'An Android app for the Indonesian Red Cross (PMI) in Hiliweto Gido Village, Nias. It sends donors schedule reminders by push notification and replaces the paper donor card with a digital one.',
    tech: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    live: '',
    repo: '',
    cover: '/img/projects/red-home.png',
    briefing:
      'PMI in Hiliweto Gido runs regular blood drives, but turnout swings widely: 387 donors in October 2023, only 135 in December 2024. Field observation in 2025 pointed to three causes. Drive schedules spread slowly and unevenly because everything is announced by hand. Paper donor cards get lost or damaged, so donation history is hard to track. And few people donate on a regular basis.',
    objectives: [
      {
        title: 'Event reminders',
        text: 'Donors tap "Remind me" to get a notification the day before a drive, and PMI staff can send a reminder to registered donors.',
      },
      {
        title: '90-day rest notice',
        text: 'Once a donation is recorded, the donor is automatically notified when they can donate again.',
      },
      { title: 'Digital donor card', text: "A unique card ID, verified by PMI staff, showing the donor's blood type." },
      { title: 'Donation history', text: 'Every past donation and the number of blood bags given.' },
      {
        title: 'Admin dashboard',
        text: 'PMI staff manage events, record donors and blood bags, track stock per blood type, and verify accounts.',
      },
    ],
    gallery: ['/img/projects/red-splash.png'],
    result:
      'Every black-box test scenario passed. In an ISO/IEC 25010 evaluation, 11 real users (7 donors and 4 PMI staff) rated the app 97.58% across usability, performance, reliability, security and compatibility.',
    color: 'pink',
  },
  {
    slug: 'digital-invitation',
    type: 'side',
    status: 'Live',
    title: 'Digital Invitation',
    client: 'Khaa Works',
    role: 'Founder and developer',
    started: 'December 2026',
    summary:
      'Online wedding and event invitations under the Khaa Works brand. Clients pick a template, I set up the rest.',
    tech: ['Web', 'Vercel'],
    live: 'https://undangan.khaaworks.com',
    repo: 'https://github.com/MikeTri05/Undangan-Digital',
    cover: '/img/projects/undangan-desktop.png',
    coverStack: [
      '/img/projects/undangan-desktop-template.png',
      '/img/projects/undangan-desktop.png',
      '/img/projects/undangan-desktop-fitur.png',
    ],
    briefing:
      'Khaa Works is my first step into running my own business. I started with digital invitations because every wedding and event needs one, and I can build, host and deliver the whole thing myself, from template to live link.',
    objectives: [
      { title: 'Template picker', text: 'Clients choose from ready-made invitation templates.' },
      { title: 'Admin dashboard', text: 'Only the owner fills in details and photos, then sends the invitation link to the client.' },
      { title: 'Own domain', text: 'Live at undangan.khaaworks.com.' },
    ],
    gallery: [
      '/img/projects/undangan-mobile.png',
      '/img/projects/undangan-template.png',
      '/img/projects/undangan-fitur.png',
      '/img/projects/undangan-cara-pesan.png',
      '/img/projects/undangan-cta.png',
    ],
    result: 'Live at undangan.khaaworks.com and ready to take its first clients.',
    color: 'aqua',
  },
  {
    slug: 'khaa-portfolio',
    type: 'side',
    status: 'Live',
    title: 'Khaa Portfolio',
    client: 'Personal',
    role: 'Design and development',
    started: 'December 2026',
    summary: "The site you're on right now. An open-world game theme, built with React.",
    tech: ['React', 'Vite', 'Vercel'],
    live: 'https://khaaworks.com',
    repo: 'https://github.com/MikeTri05/portofolio',
    cover: '/img/khaa-portrait.webp',
    briefing:
      'I wanted a portfolio people remember, not just a list of projects. So it plays like a game: a loading screen, a pause menu, a minimap, and projects as missions.',
    objectives: [
      { title: 'Loading screen and pause menu', text: 'Game-style navigation that stays easy to use.' },
      { title: 'Minimap', text: 'Shows where you are on the page and jumps anywhere in one click.' },
      { title: 'Mission pages', text: 'Every project gets a case study and recommendations for the next one.' },
      { title: 'GitHub activity', text: 'Pulled live from GitHub every time the page loads.' },
    ],
    gallery: [],
    result: 'Live at khaaworks.com and linked from my Instagram bio.',
    color: 'orange',
  },
  {
    slug: 'dompetku',
    type: 'side',
    status: 'Completed',
    title: 'DompetKu',
    client: 'Personal',
    role: 'Developer',
    started: 'December 2026',
    summary: 'A money tracker for everyday income and expenses. Works fully offline, and syncs to the cloud once you sign in.',
    tech: ['Flutter', 'Dart', 'Drift (SQLite)', 'Riverpod', 'Firebase'],
    live: '',
    repo: '',
    cover: '/img/projects/dompetku-home.png',
    briefing:
      "Plenty of people still track their money with pen and paper. I built DompetKu for them, and for anyone who wants their finances in order: a simple everyday app to record income and expenses without the notebook.",
    objectives: [
      { title: 'Track income and expenses', text: 'Log every transaction by category in a few taps.' },
      { title: 'Budgets and recurring transactions', text: 'Set monthly budgets, and let regular bills record themselves.' },
      { title: 'Stats and charts', text: 'See where the money goes each month at a glance.' },
      { title: 'Offline first, cloud sync', text: "Data lives on the phone and syncs with Firebase when you're signed in." },
      { title: 'Export and backup', text: 'PDF reports, Excel-ready CSV, and backup files you can restore anytime.' },
      { title: 'Daily reminder', text: "A gentle nudge to log today's spending." },
    ],
    gallery: [],
    result: 'Complete. Every feature works, both offline and with cloud sync.',
    color: 'sun',
  },
]

// Disembunyikan sampai KhaaBot dibuat. Pindahkan kembali ke dalam array untuk menampilkannya.
/*
  {
    slug: 'khaabot',
    type: 'side',
    status: 'In progress',
    title: 'KhaaBot',
    client: 'Personal',
    role: 'Developer',
    started: 'December 2026',
    summary: 'A WhatsApp bot built from scratch. [Main feature of the bot.]',
    tech: ['[Technology]'],
    live: '',
    repo: '',
    cover: '',
    briefing: '[What KhaaBot does and who it is for.]',
    objectives: [
      { title: '[Feature 1]', text: '[Short explanation]' },
      { title: '[Feature 2]', text: '[Short explanation]' },
    ],
    gallery: [],
    result: '[Latest status.]',
    color: 'pink',
  },
*/

export const findProject = (slug) => projects.find((p) => p.slug === slug)
