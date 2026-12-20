export const profile = {
  alias: 'Khaa',
  name: 'Michael Tri Patriot Zai',
  city: 'Medan, ID',
  tagline: 'Mobile & web dev. Quality obsessed.',
  intro:
    'Computer Science graduate from Universitas Mikroskil. I build Flutter apps and React web apps, ship them live, and make sure they can actually be relied on.',
  portrait: '/img/khaa-portrait.webp',
  github: 'MikeTri05', 
}

export const contacts = [
  { label: 'Email', value: 'zaimichael4@gmail.com', href: 'mailto:zaimichael4@gmail.com', color: 'pink' },
  { label: 'GitHub', value: '@MikeTri05', href: 'https://github.com/MikeTri05', color: 'aqua' },
  { label: 'LinkedIn', value: 'michael-zai', href: 'https://linkedin.com/in/michael-zai', color: 'sun' },
  { label: 'Instagram', value: '@khaa.17', href: 'https://www.instagram.com/khaa.17', color: 'lilac' },
]

export const skills = [
  {
    title: 'Mobile Development',
    text: 'Building Android and iOS apps with Flutter, from screen design to a working backend.',
    color: 'aqua',
  },
  {
    title: 'Web Development',
    text: 'Websites and web apps with React, Next.js and TypeScript, backed by Node.js, Supabase or PostgreSQL, shipped all the way to a live domain.',
    color: 'orange',
  },
  {
    title: 'Software Quality',
    text: 'Software testing, SDLC and requirement analysis. For my thesis I evaluated a real app against ISO/IEC 25010 and black-box testing.',
    color: 'pink',
  },
  {
    title: 'AI Integration',
    text: 'Bringing models into real apps: an LSTM failure-risk model running in the browser with TensorFlow.js, and a Gemini-powered copilot kept safe behind a server.',
    color: 'lilac',
  },
  {
    title: 'UI/UX Design',
    text: 'Designing screens people understand at a glance, with clear flows, layouts that work on phone and desktop, and a look that fits each product.',
    color: 'sun',
  },
  {
    title: 'Backend & Database',
    text: 'Data that stays safe and in sync: Supabase and PostgreSQL with records kept separate for every owner, and offline-first apps that sync with Firebase.',
    color: 'aqua',
  },
  {
    title: 'Product Building',
    text: 'Taking an idea from first sketch to a live product. I founded and built Digital Invitation and Khaa Kos under my own brand, Khaa Works.',
    color: 'orange',
  },
  {
    title: 'Cloud & Deployment',
    text: 'Shipping to Vercel on a custom domain, with API keys kept on the server, backed by Red Hat, AWS and Huawei networking courses.',
    color: 'pink',
  },
]

export const tools = [
  { name: 'Flutter', group: 'Mobile' },
  { name: 'Dart', group: 'Mobile' },
  { name: 'Riverpod', group: 'Mobile' },
  { name: 'Drift (SQLite)', group: 'Mobile' },
  { name: 'React', group: 'Web' },
  { name: 'Next.js', group: 'Web' },
  { name: 'JavaScript', group: 'Web' },
  { name: 'TypeScript', group: 'Web' },
  { name: 'Tailwind CSS', group: 'Web' },
  { name: 'Vite', group: 'Web' },
  { name: 'Recharts', group: 'Web' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'Express', group: 'Backend' },
  { name: 'Firebase', group: 'Backend' },
  { name: 'Supabase', group: 'Backend' },
  { name: 'PostgreSQL', group: 'Backend' },
  { name: 'XAMPP', group: 'Backend' },
  { name: 'Zod', group: 'Backend' },
  { name: 'TensorFlow.js', group: 'AI' },
  { name: 'Gemini API', group: 'AI' },
  { name: 'Jupyter', group: 'AI' },
  { name: 'Python', group: 'AI' },
  { name: 'Claude Code', group: 'AI' },
  { name: 'Git', group: 'Workflow' },
  { name: 'GitHub', group: 'Workflow' },
  { name: 'VS Code', group: 'Workflow' },
  { name: 'Postman', group: 'Workflow' },
  { name: 'Vercel', group: 'Workflow' },
  { name: 'ESLint', group: 'Workflow' },
  { name: 'pnpm', group: 'Workflow' },
]

// Bagian Profile (untuk HRD). Jangan tulis alamat, nomor HP, atau tanggal lahir di sini.
export const profileSheet = {
  origin: 'Medan, North Sumatra',
  headline: 'Informatics graduate, open to work',
  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'Good' },
  ],
  education: [
    { degree: 'Bachelor of Informatics (S1)', school: 'Universitas Mikroskil', period: '2022 – 2026' },
    { degree: 'High school', school: 'SMA Negeri Unggulan Sukma Nias', period: '2019 – 2022' },
  ],
  hobbies: ['Gym', 'Badminton', 'Music'],
}

// Sertifikat pilihan. moreCount = total sertifikat di CV (22) dikurangi yang ditampilkan.
export const certificates = {
  shown: [
    { name: 'Red Hat System Administration I (RH124)', issuer: 'Red Hat' },
    { name: 'HCIA-AI V3.5', issuer: 'Huawei' },
    { name: 'HCIA-Datacom V1.0', issuer: 'Huawei' },
    { name: 'React & Back-End with AI', issuer: 'Asah by Dicoding' },
    { name: 'Cloud and Gen AI on AWS', issuer: 'Dicoding' },
    { name: 'Agentic Automation', issuer: 'UiPath' },
  ],
  moreCount: 16,
  moreText: '16 more certificates from Dicoding, Huawei, Google and others.',
  allHref: 'https://linkedin.com/in/michael-zai',
}

export const timeline = [
  {
    chapter: 'Chapter 1',
    period: 'Sep 2025 – Present',
    role: 'Lecturer Assistant',
    place: 'Universitas Mikroskil',
    color: 'aqua',
  },
  {
    chapter: 'Chapter 2',
    period: 'Aug 2025 – Jan 2026',
    role: 'Independent Study',
    place: 'Asah by Dicoding · React & Back-End with AI',
    color: 'orange',
  },
  {
    chapter: 'Chapter 3',
    period: 'Nov 2022 – Jan 2025',
    role: 'Marketing Staff',
    place: 'Mikroskil Esport',
    color: 'pink',
  },
  {
    chapter: 'Chapter 4',
    period: '2020 – 2022',
    role: 'Moonton Student Leader Ambassador (MSL A)',
    place: 'Moonton · during high school',
    color: 'lilac',
  },
]

export const loadingTips = [
  'Press Esc or the ☰ button any time to open the menu.',
  'Click the minimap in the bottom-right corner to jump anywhere.',
  'Every mission has its own page with a full case study.',
  'Missions marked LIVE can be played right in your browser.',
]
