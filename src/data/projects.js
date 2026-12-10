// Daftar proyek (misi). Setiap proyek otomatis punya halaman: /missions/<slug>
//
// Cara menambah proyek: salin satu blok { ... }, ganti isinya, simpan.
// - live: link hasil deploy. Kosongkan ('') kalau belum online, tombolnya jadi "SOON".
// - repo: link GitHub. Kosongkan kalau repo-nya privat.
// - cover / gallery: taruh gambar di folder public/img/projects/ lalu tulis path-nya,
//   misalnya '/img/projects/pmi-1.webp'. Kosongkan kalau belum ada.
// - type: 'main' untuk misi utama (cuma satu), 'side' untuk misi sampingan.
// Teks dalam [kurung siku] adalah placeholder yang perlu kamu ganti (dalam bahasa Inggris).

export const projects = [
  {
    slug: 'reliable-emergency-donor',
    type: 'main',
    status: 'In progress',
    title: 'Reliable Emergency Donor',
    client: 'PMI Hiliweto Gido Village, Nias',
    role: '[Your role on the project]',
    started: 'October 2025',
    summary:
      'A mobile app for the Indonesian Red Cross (PMI) in Hiliweto Gido Village, Nias Regency. [One sentence on the problem it solves.]',
    tech: ['Flutter', 'Dart', '[Backend]'],
    live: '',
    repo: '',
    cover: '',
    briefing: '[The problem PMI faced before this app existed, and why it matters to the village.]',
    objectives: [
      { title: '[Feature 1]', text: '[Short explanation]' },
      { title: '[Feature 2]', text: '[Short explanation]' },
      { title: '[Feature 3]', text: '[Short explanation]' },
      { title: '[Feature 4]', text: '[Short explanation]' },
    ],
    gallery: [],
    result: '[What has been achieved, what you learned, and what comes next.]',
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
    cover: '',
    briefing: '[Why you started this digital invitation service.]',
    objectives: [
      { title: 'Template picker', text: 'Clients choose from ready-made invitation templates.' },
      { title: 'Admin dashboard', text: 'Only the owner fills in details and photos, then sends the invitation link to the client.' },
      { title: 'Own domain', text: 'Live at undangan.khaaworks.com.' },
    ],
    gallery: [],
    result: '[Results so far and what you plan to add.]',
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
    status: 'In progress',
    title: 'DompetKu',
    client: 'Personal',
    role: 'Developer',
    started: 'December 2026',
    summary: 'A monthly money tracker for income and expenses. The first version works fully offline.',
    tech: ['Flutter', 'Dart'],
    live: '',
    repo: '',
    cover: '',
    briefing: '[Why you are building DompetKu.]',
    objectives: [
      { title: 'Track income and expenses', text: '[Short explanation]' },
      { title: 'Monthly summary', text: '[Short explanation]' },
      { title: 'Offline first', text: 'The first version runs without cloud sync.' },
    ],
    gallery: [],
    result: '[Latest status.]',
    color: 'sun',
  },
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
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
