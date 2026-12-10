// Data umum situs. Ubah teks di sini, tampilan ikut berubah otomatis.

export const profile = {
  alias: 'Khaa',
  name: 'Michael Tri Patriot Zai',
  city: 'Medan, ID',
  tagline: 'Mobile dev. Quality obsessed.',
  intro:
    'Computer Science graduate from Universitas Mikroskil. I build Flutter apps and make sure they can actually be relied on.',
  portrait: '/img/khaa-portrait.webp',
  github: 'MikeTri05', // dipakai untuk mengambil aktivitas GitHub secara otomatis
}

export const contacts = [
  { label: 'Email', value: 'zaimichael4@gmail.com', href: 'mailto:zaimichael4@gmail.com', color: 'pink' },
  { label: 'GitHub', value: '@MikeTri05', href: 'https://github.com/MikeTri05', color: 'aqua' },
  { label: 'LinkedIn', value: 'michael-zai', href: 'https://linkedin.com/in/michael-zai', color: 'sun' },
]

export const skills = [
  {
    title: 'Mobile Development',
    text: 'Building Android and iOS apps with Flutter, from screen design to a working backend.',
    color: 'aqua',
  },
  {
    title: 'Web Development',
    text: 'Websites and web apps with React and Node.js, shipped all the way to a live domain.',
    color: 'orange',
  },
  {
    title: 'Software Quality',
    text: 'Software testing, SDLC and requirement analysis. For my thesis I evaluated a real app against ISO/IEC 25010 and black-box testing.',
    color: 'pink',
  },
]

// Peralatan (tools). Tambah atau hapus baris sesukamu.
export const tools = [
  { name: 'Flutter', group: 'Mobile' },
  { name: 'Dart', group: 'Mobile' },
  { name: 'Firebase', group: 'Backend' },
  { name: 'Supabase', group: 'Backend' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'React', group: 'Web' },
  { name: 'JavaScript', group: 'Web' },
  { name: 'Vite', group: 'Web' },
  { name: 'Git', group: 'Workflow' },
  { name: 'GitHub', group: 'Workflow' },
  { name: 'VS Code', group: 'Workflow' },
  { name: 'Vercel', group: 'Deploy' },
]

export const timeline = [
  {
    chapter: 'Chapter 1',
    period: 'Sep 2025 – Sep 2026',
    role: 'Teaching Assistant',
    place: 'Computer Science, Universitas Mikroskil',
    color: 'aqua',
  },
  {
    chapter: 'Chapter 2',
    period: 'Sep 2025 – Sep 2026',
    role: 'Marketing Staff',
    place: 'Mikroskil Esport',
    color: 'pink',
  },
  {
    chapter: 'Chapter 3',
    period: 'One semester',
    role: 'Independent Study',
    place: 'ASAH by Dicoding · React & Back End JavaScript',
    color: 'orange',
  },
]

export const loadingTips = [
  'Press Esc or the ☰ button any time to open the menu.',
  'Click the minimap in the bottom-right corner to jump anywhere.',
  'Every mission has its own page with a full case study.',
  'Missions marked LIVE can be played right in your browser.',
]
