import { useState, useEffect, useRef } from "react";

/* ---------- KONTEN (edit di sini) ---------- */
const LINKS = {
  github: "https://github.com/MikeTri05",
  linkedin: "https://linkedin.com/in/michael-zai",
  email: "mailto:zaimichael4@gmail.com",
  instagram: "https://www.instagram.com/khaa.17",
};

const T = {
  nav: ["About", "Skills", "Projects", "Experience", "Contact"],
  hello: "Hi, I'm",
  role: "A mobile app developer who cares about software quality.",
  intro:
    "Informatics Engineering graduate from Universitas Mikroskil. I build Flutter apps and make sure they can actually be relied on.",
  cta1: "See my work",
  cta2: "Get in touch",
  sticker: "Open to work",
  aboutT: "About me",
  about: [
    "I recently completed my bachelor's degree in Informatics Engineering at Universitas Mikroskil, Medan (2022–2026), with a focus on software engineering, especially mobile development with Dart and Flutter. I'm also an alumnus of Asah led by Dicoding Indonesia, where I built projects as part of a team.",
    "My undergraduate thesis evaluated software quality models, moving from the FURPS framework to modern non-functional requirement methods. That's why I think about quality from the requirements stage, not only at testing time.",
    "I currently work as a Teaching Assistant at Universitas Mikroskil while looking for a full-time role as a mobile or software developer. Outside of code, I enjoy the gym, badminton, and music.",
  ],
  skillT: "Skills",
  skills: [
    ["Mobile", ["Flutter", "Dart", "Riverpod"]],
    ["Backend & database", ["Firebase", "Supabase", "SQLite (Drift)", "Node.js"]],
    ["Web & AI", ["React.js", "Node.js", "AI-assisted development"]],
    ["Software quality", ["Software Testing", "SDLC", "Requirement Analysis", "UI/UX Understanding"]],
  ],
  projT: "Projects",
  projects: [
    {
      name: "DompetKu",
      sub: "An offline-first personal finance tracker for everyday spending",
      link: "https://github.com/MikeTri05/dompetku",
      bg: "var(--mint)",
      screen: { src: "/projects/dompetku-dashboard.png", alt: "DompetKu dashboard screen", ratio: "390/844" },
      splash: { bg: "#E3EFEC", logo: "/projects/dompetku-icon.png" },
      icon: { src: "/projects/dompetku-icon.png", size: "cover", pos: "center" },
      desc: "An offline-first finance tracker with a balance dashboard, spending by category, and 6-month trends. No account needed.",
      tech: ["Flutter", "Dart", "Riverpod", "Drift (SQLite)", "fl_chart"],
      status: "In active development",
      rows: [
        ["Problem", "Keeping track of daily income and expenses is tedious, and most apps need an account or an internet connection."],
        ["Solution", "A monthly tracker that works fully offline: a balance dashboard, spending by category, a 6-month trend chart, history with filters and swipe-to-delete with undo, and custom categories."],
      ],
    },
    {
      name: "Reliable Emergency Donor",
      sub: "A blood donation app for PMI (Indonesian Red Cross) Nias Regency",
      link: "https://github.com/MikeTri05/reliable",
      bg: "var(--pink)",
      screen: { src: "/projects/red-home.png", alt: "Reliable Emergency Donor home screen", ratio: "360/640" },
      splash: { src: "/projects/red-splash.png", alt: "Reliable Emergency Donor splash screen" },
      icon: { src: "/projects/red-splash.png", size: "290%", pos: "50% 43%", bg: "#fff" },
      desc: "An Android app for PMI Nias Regency that shares blood donation schedules and reminds donors with push notifications.",
      tech: ["Flutter", "Dart", "Push notifications"],
      status: "In development since Mar 2026",
      rows: [
        ["Problem", "PMI needed an easier, more organized way to tell donors about upcoming donation schedules."],
        ["Solution", "An Android app that shares donation schedules and sends push notifications to remind donors, so communication with donors stays simple and regular."],
        ["My role", "App development and team coordination, as our team's final project."],
      ],
    },
  ],
  expT: "Experience",
  exp: [
    ["Teaching Assistant", "Universitas Mikroskil, Medan", "Sep 2025 – Present", "Help students find, troubleshoot, and debug errors in their code during programming lab sessions. Walk them step by step through the software development process, turning complex technical logic into clear actions. Review their code and logic against functional requirements and good practice. Also took part in a training program for teachers at SMA Dharma Bakti Lubuk Pakam."],
    ["React & Back-End with AI", "Asah led by Dicoding Indonesia", "Aug 2025 – Jan 2026", "Completed a program focused on app development, back-end programming, and using AI, finishing projects as part of a team."],
    ["Marketing Staff", "Mikroskil Esport, Medan", "Nov 2022 – Jan 2025", "Coordinated with the team to run activities, shared event information, and helped plan and run events."],
  ],
  certT: "Certificates",
  certs: [
    "Red Hat System Administration I (RH124), 2024",
    "HCIA-AI V3.5, Huawei, 2024",
    "HCIA-Datacom V1.0, Huawei, 2025",
    "Intro to Software Engineering, RevoU, 2025",
    "Google I/O Extended Medan, GDG Medan, 2025",
    "UiPath Agentic Automation: Introduction and Use Case, 2025",
    "Back-End Fundamentals with JavaScript, Dicoding, 2025",
    "Web App Fundamentals with React, Dicoding, 2025",
    "Cloud and Gen AI Basics on AWS, Dicoding, 2025",
    "TDC Business Plan Competition, 2024",
    "Certificate of Achievement, Mikroskil Annual Intramural Competition, 2023",
  ],
  contactT: "Let's talk",
  contactP: "Open to full-time roles, contract work, and collaborations.",
  foot: "Built with React and plenty of sunflower seeds.",
  services: [
    ["Flutter app development", "Android & iOS apps from idea to release"],
    ["Software testing & QA", "Test plans, bug hunting, and quality checks"],
    ["Requirement analysis", "Turning needs into clear, testable specs"],
    ["React web pages", "Landing pages and simple web apps"],
  ],
};

const IDS = ["about", "skills", "projects", "experience", "contact"];
const TINTS = ["var(--mint)", "var(--peach)", "var(--butter)", "var(--pink)"];

const X = { music: "Music", quote: "Building apps that are useful, not just running.", stashT: "What's in my cheeks", iam: "You can count on me as a", roles: ["Flutter developer", "software tester", "web learner"] };
const SEEDS = [[6,17,0],[16,26,-9],[28,20,-3],[40,24,-14],[52,18,-6],[63,27,-11],[74,21,-2],[85,25,-8],[94,19,-13]];

/* ---------- MUSIK (dibuat dari kode, tanpa file audio) ---------- */
// Taruh file lagu di folder "public" dengan nama music.mp3. Kalau file tidak ada, lagu buatan kode yang diputar.
const TRACK = "/music.mp3";
const VOLUME = 0.5; // volume lagu buatan kode (0 sampai 1). Naikkan kalau masih pelan.
const TRACK_BPM = 84; // ubah sesuai tempo lagumu supaya anggukan hamster pas dengan ketukan
const audio = { on: false, sfx: null };

function squeak() {
  if (!audio.on) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    audio.sfx = audio.sfx || new AC();
    const c = audio.sfx, t = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(1500, t);
    o.frequency.exponentialRampToValueAtTime(2600, t + 0.07);
    o.frequency.exponentialRampToValueAtTime(1800, t + 0.14);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + 0.18);
  } catch { /* audio not supported: skip the squeak */ }
}

// Perangkat suara dasar: nada, kick, snare, hi-hat
function makeKit(c, cutoff) {
  const master = c.createGain();
  master.gain.value = VOLUME;
  master.connect(c.destination);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = cutoff;
  lp.connect(master);
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const note = (m, t, dur, type, vol) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(lp);
    o.start(t); o.stop(t + dur + 0.05);
  };
  const noise = c.createBuffer(1, Math.floor(c.sampleRate * 0.1), c.sampleRate);
  noise.getChannelData(0).forEach((_, i, a) => { a[i] = Math.random() * 2 - 1; });
  const burst = (t, type, freq, vol, dur) => {
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    s.buffer = noise;
    f.type = type;
    f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master);
    s.start(t);
  };
  const hat = (t, v = 0.05) => burst(t, "highpass", 7000, v, 0.05);
  const snare = (t) => burst(t, "bandpass", 2200, 0.35, 0.1);
  const kick = (t) => {
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
    g.gain.setValueAtTime(0.5, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + 0.22);
  };
  return { note, hat, snare, kick };
}

// Penjadwal: memanggil play(nomorLangkah, waktu) sedikit lebih awal dari waktu putarnya
function schedule(c, step, play) {
  let n = 0, next = c.currentTime + 0.1;
  const tick = () => {
    while (next < c.currentTime + 0.5) { play(n, next); next += step; n++; }
  };
  tick();
  const id = setInterval(tick, 120);
  return () => { clearInterval(id); c.close(); };
}

// Lagu bergaya game petualangan 8-bit (140 bpm, C mayor): melodi square, arpeggio, bass triangle, drum
function gameTrack(c) {
  const { note, hat, snare, kick } = makeKit(c, 6500);
  const step = 60 / 140 / 4;
  const roots = [36, 43, 45, 41, 36, 43, 41, 43];
  const chords = [[60, 64, 67, 72], [59, 62, 67, 71], [57, 60, 64, 69], [60, 65, 69, 72], [60, 64, 67, 72], [59, 62, 67, 71], [60, 65, 69, 72], [59, 62, 67, 71]];
  const arp = [0, 1, 2, 3, 2, 1, 2, 3, 0, 1, 2, 3, 2, 1, 2, 3];
  const scale = [72, 74, 76, 79, 81, 84];
  const mel = [
    [3, null, 2, 3, 4, null, 3, null],
    [2, null, 1, 2, 3, null, null, null],
    [3, null, 4, 3, 2, null, 0, null],
    [1, null, 2, null, 1, null, 0, null],
    [3, null, 4, 5, 4, null, 3, null],
    [2, null, 3, null, 4, null, 3, 2],
    [1, null, 2, 1, 0, null, 2, null],
    [2, null, 1, null, 0, null, null, null],
  ];
  return schedule(c, step, (n, t) => {
    const bar = Math.floor(n / 16) % 8, k = n % 16;
    note(chords[bar][arp[k]], t, step * 0.9, "square", 0.03);
    if (k % 2 === 0) {
      note(roots[bar] + (k % 4 === 2 ? 12 : 0), t, step * 1.8, "triangle", 0.2);
      const m = mel[bar][k / 2];
      if (m !== null) note(scale[m], t, step * 3.2, "square", 0.06);
      hat(t, k % 4 === 2 ? 0.05 : 0.025);
    }
    if (k === 0 || k === 8) kick(t);
    if (k === 4 || k === 12) snare(t);
  });
}

// Lagu lo-fi santai (84 bpm): akor lembut, bass, kick halus, hi-hat, dan melodi kotak musik
function lofiTrack(c) {
  const { note, hat, kick } = makeKit(c, 2400);
  const step = 60 / 84 / 2;
  const chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]];
  const bass = [45, 41, 36, 43];
  const scale = [69, 72, 74, 76, 79, 81];
  const mel = [
    [5, null, 3, null, 4, null, 2, null],
    [4, null, 3, null, 2, null, 0, null],
    [3, null, 4, null, 5, null, 4, null],
    [2, null, 3, 2, 0, null, null, null],
  ];
  return schedule(c, step, (n, time) => {
    const bar = Math.floor(n / 8) % 4, k = n % 8;
    const t = time + (k % 2 ? step * 0.14 : 0); // sedikit swing
    if (k === 0) chords[bar].forEach((m) => note(m, t, step * 8, "triangle", 0.05));
    if (k === 0 || k === 4) { note(bass[bar], t, step * 3.5, "sine", 0.22); kick(t); }
    if (k % 2 === 1) hat(t);
    const m = mel[bar][k];
    if (m !== null) note(scale[m], t, step * 2, "sine", 0.09);
  });
}

function startMusic(kind) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return () => {};
  const c = new AC();
  return kind === "lofi" ? lofiTrack(c) : gameTrack(c);
}

/* ---------- KOMPONEN ---------- */
const INK = "#2E1A6B", FUR = "#BDB8E0", TAN = "#F2C08F", TAN2 = "#E5A56F";

// Hamster kawaii (tampak depan). Koordinat 120x110.
function Hamster({ look = { x: 0, y: 0 }, still = false, seed = false, nibble = false, mood = "" }) {
  const ex = look.x * 3.5, ey = look.y * 3;
  const eye = (cx) =>
    mood === "happy" ? (
      <path d={`M${cx - 6} 55q6-10 12 0`} stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    ) : (
      <g className="eye">
        <ellipse cx={cx + ex} cy={52 + ey} rx="5.5" ry="7" fill={INK} />
        <circle cx={cx - 1.5 + ex} cy={49 + ey} r="2" fill="#fff" />
        <circle cx={cx + 2 + ex} cy={55 + ey} r="1" fill="#fff" />
      </g>
    );
  return (
    <g>
      <g className={still ? undefined : "hbody"}>
        <ellipse className={still ? undefined : "leg"} cx="42" cy="103" rx="8" ry="5" fill={TAN} stroke={INK} strokeWidth="3" />
        <ellipse className={still ? undefined : "leg l2"} cx="78" cy="103" rx="8" ry="5" fill={TAN} stroke={INK} strokeWidth="3" />
        <circle cx="30" cy="26" r="15" fill={TAN} stroke={INK} strokeWidth="4" />
        <circle cx="30" cy="26" r="7.5" fill={TAN2} />
        <circle cx="90" cy="26" r="15" fill={TAN} stroke={INK} strokeWidth="4" />
        <circle cx="90" cy="26" r="7.5" fill={TAN2} />
        <path d="M60 18C88 18 108 34 108 58C113 78 112 100 90 102H30C8 100 7 78 12 58C12 34 32 18 60 18Z" fill={FUR} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M56 20q-3 9 1 18h8q-2-9-1-18z" fill="#A39DCF" />
        <ellipse cx="30" cy="54" rx="6" ry="4" fill="#AFA9D6" />
        <ellipse cx="90" cy="54" rx="6" ry="4" fill="#AFA9D6" />
        <path d="M60 60C84 60 98 70 98 84C98 97 92 99 80 99H40C28 99 22 97 22 84C22 70 36 60 60 60Z" fill="#fff" />
        {eye(44)}{eye(76)}
        {mood === "mad" && <path d="M36 42l16 6M84 42l-16 6" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />}
        <ellipse cx="60" cy="62" rx="2.6" ry="1.9" fill={INK} />
        {mood === "wow" ? (
          <ellipse cx="60" cy="70" rx="3.5" ry="4.5" fill="#FF7A8C" stroke={INK} strokeWidth="2" />
        ) : (
          <path d="M60 64q-3 4-6 1M60 64q3 4 6 1" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        )}
        <path d="M9 52H2M10 60L3 64M111 52h7M110 60l7 4" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        {seed ? (
          <g>
            <g className={nibble ? "nib" : undefined}>
              <ellipse cx="60" cy="82" rx="13" ry="19" fill="#6F6A78" stroke={INK} strokeWidth="3.5" transform="rotate(-8 60 82)" />
              <path d="M60 66v32M52 71q-4 11 0 22M68 71q4 11 0 22" stroke={TAN} strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
            <ellipse cx="46" cy="82" rx="6" ry="7" fill={TAN} stroke={INK} strokeWidth="3" />
            <ellipse cx="74" cy="82" rx="6" ry="7" fill={TAN} stroke={INK} strokeWidth="3" />
          </g>
        ) : (
          <g fill={TAN} stroke={INK} strokeWidth="2.5">
            <ellipse cx="46" cy="85" rx="5" ry="6" />
            <ellipse cx="74" cy="85" rx="5" ry="6" />
          </g>
        )}
      </g>
      {mood === "happy" && (
        <g fill="#FF6B81"><text x="103" y="15" fontSize="16">♥</text><text x="108" y="34" fontSize="11">♥</text></g>
      )}
      {mood === "wow" && <text x="100" y="14" fontSize="18" fontWeight="800" fill={INK}>!?</text>}
      {mood === "mad" && <path d="M101 3l6 6M113 3l-6 6M101 17l6-6M113 17l-6-6" stroke="#FF5A6E" strokeWidth="3" strokeLinecap="round" />}
    </g>
  );
}

// Hamster tidur meringkuk. Koordinat 130x70.
function Sleeper() {
  return (
    <g>
      <circle cx="34" cy="28" r="11" fill={TAN} stroke={INK} strokeWidth="4" />
      <circle cx="34" cy="28" r="5" fill={TAN2} />
      <circle cx="70" cy="24" r="11" fill={TAN} stroke={INK} strokeWidth="4" />
      <circle cx="70" cy="24" r="5" fill={TAN2} />
      <path d="M8 60C4 40 22 24 52 24C86 22 116 32 122 54C124 64 120 67 108 67H20C12 67 9 64 8 60Z" fill={FUR} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M62 24q-1 8 3 14h7q-3-7-2-14z" fill="#A39DCF" />
      <path d="M11 58C18 66 42 66 54 61C62 56 58 51 44 50C28 48 12 50 11 58Z" fill="#fff" />
      <path d="M26 46q4 4 8 0M50 44q4 4 8 0" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="42" cy="52" rx="2.4" ry="1.8" fill={INK} />
      <path d="M42 55q-2 3-4 1M42 55q2 3 4 1" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="66" rx="6" ry="4" fill={TAN} stroke={INK} strokeWidth="3" />
      <ellipse cx="50" cy="67" rx="6" ry="4" fill={TAN} stroke={INK} strokeWidth="3" />
    </g>
  );
}

function Wheel() {
  return (
    <svg className="wheel" viewBox="0 0 140 140" aria-hidden="true">
      <g className="ring" fill="none" stroke="#2E1A6B" strokeWidth="4" strokeLinecap="round">
        <circle cx="70" cy="70" r="60" />
        <path d="M70 10V130M18 40L122 100M18 100L122 40" strokeWidth="2.5" />
      </g>
      <g transform="translate(36.5 62) scale(.56)"><Hamster /></g>
      <path d="M40 136H100" stroke="#2E1A6B" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

// Mockup ponsel 3D yang menampilkan cuplikan aplikasi DompetKu
function Phone() {
  const seg = [["#8FD3B6", 45], ["#FFB98A", 30], ["#B9AEF5", 25]];
  let off = 25;
  return (
    <div className="phone-wrap">
      <div className="phone" role="img" aria-label="DompetKu app preview">
        <div className="notch" />
        <div className="ph-top"><b>DompetKu</b><span>Dec</span></div>
        <div className="ph-bal"><small>Balance</small><strong>Rp 2.450.000</strong></div>
        <div className="ph-chart">
          <svg viewBox="0 0 42 42" aria-hidden="true">
            {seg.map(([c, v]) => {
              const el = <circle key={c} cx="21" cy="21" r="15.9" fill="none" stroke={c} strokeWidth="6" strokeDasharray={`${v} ${100 - v}`} strokeDashoffset={off} />;
              off -= v;
              return el;
            })}
          </svg>
          <ul>
            <li><i style={{ background: "#8FD3B6" }} />Food</li>
            <li><i style={{ background: "#FFB98A" }} />Transport</li>
            <li><i style={{ background: "#B9AEF5" }} />Other</li>
          </ul>
        </div>
        {[["Salary", "+4.000.000", "in"], ["Lunch", "-35.000", ""], ["Bus", "-20.000", ""]].map(([n, v, k]) => (
          <div key={n} className="ph-row"><span>{n}</span><b className={k}>{v}</b></div>
        ))}
      </div>
    </div>
  );
}

// Hamster mengintip dari liang: matanya mengikuti kursor, klik untuk mengagetkannya
function Peek() {
  const box = useRef(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [pop, setPop] = useState({ n: 0, say: "" });
  useEffect(() => {
    const move = (e) => {
      const r = box.current && box.current.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 300);
      setLook({ x: (dx / d) * k, y: (dy / d) * k });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const says = ["squeak!", "eep!", "*nom nom*", "hi!"];
  const poke = () => {
    squeak();
    setPop((p) => ({ n: p.n + 1, say: says[p.n % says.length] }));
  };
  return (
    <div className="peek" ref={box} role="button" tabIndex={0} aria-label="Hamster"
      onClick={poke} onKeyDown={(e) => e.key === "Enter" && poke()}>
      <svg key={pop.n} className={pop.n ? "jump" : ""} viewBox="0 0 120 110" aria-hidden="true">
        <Face look={look} />
      </svg>
      {pop.n > 0 && (
        <div key={"b" + pop.n} className="burst">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <span key={i} style={{ "--dx": `${Math.cos(a) * 90}px`, "--dy": `${Math.sin(a) * 90 - 20}px` }} />;
          })}
          <b className="say">{pop.say}</b>
        </div>
      )}
    </div>
  );
}

function Face({ look }) {
  return <Hamster look={look} still />;
}

// Saat halaman di-scroll, hamster melompat dari balik foto ke pojok layar dan terus menatap kursor
function Hopper() {
  const el = useRef(null);
  const anim = useRef(null);
  const prev = useRef(false);
  const [docked, setDocked] = useState(false);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [say, setSay] = useState({ n: 0, t: "" });
  const [mood, setMood] = useState("");
  const clicks = useRef(0);
  const moodT = useRef(0);

  useEffect(() => {
    const onScroll = () => setDocked((d) => (d ? window.scrollY > 8 : window.scrollY > 40));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const move = (e) => {
      const r = el.current && el.current.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 300);
      setLook({ x: (dx / d) * k, y: (dy / d) * k });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const land = () => {
    const n = el.current;
    if (!n) return;
    n.classList.add("land");
    setTimeout(() => n.classList.remove("land"), 450);
  };

  useEffect(() => {
    const node = el.current;
    const peek = document.querySelector(".peek");
    if (!node || !peek || prev.current === docked) return;
    prev.current = docked;
    if (anim.current) anim.current.cancel();
    const r = peek.getBoundingClientRect();
    node.style.visibility = "visible";
    const e = node.getBoundingClientRect();
    const dx = r.left - e.left, dy = Math.max(r.top, 12) - e.top, sc = r.width / e.width;
    const from = `translate(${dx}px,${dy}px) scale(${sc})`;
    const mid = `translate(${dx * 0.6}px,${dy * 0.6 - 120}px) scale(${(1 + sc) / 2})`;
    const rest = "translate(0,0) scale(1)";
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (docked) {
      peek.style.visibility = "hidden";
      if (calm) return;
      anim.current = node.animate([{ transform: from }, { transform: mid, offset: 0.4 }, { transform: rest }], { duration: 850, easing: "cubic-bezier(.3,.6,.4,1)" });
      anim.current.onfinish = land;
    } else if (calm) {
      node.style.visibility = "hidden";
      peek.style.visibility = "";
    } else {
      anim.current = node.animate([{ transform: rest }, { transform: mid, offset: 0.4 }, { transform: from }], { duration: 700, easing: "ease-in" });
      anim.current.onfinish = () => { node.style.visibility = "hidden"; peek.style.visibility = ""; };
    }
  }, [docked]);

  const poke = () => {
    const k = clicks.current++;
    squeak();
    setSay({ n: k + 1, t: ["hehe~", "eh?!", "grrr!"][k % 3] });
    setMood(["happy", "wow", "mad"][k % 3]);
    clearTimeout(moodT.current);
    moodT.current = setTimeout(() => setMood(""), 1600);
    land();
  };

  return (
    <div className="hopper" ref={el} role="button" tabIndex={0} aria-label="Hamster"
      onClick={poke} onKeyDown={(e) => e.key === "Enter" && poke()}>
      <svg viewBox="0 0 120 110" aria-hidden="true"><Hamster still seed look={look} mood={mood} /></svg>
      {["♪", "♫", "♪"].map((ch, i) => (
        <span key={i} className="note" style={{ "--nx": `${(i - 1) * 26}px`, animationDelay: `${i * 0.8}s` }}>{ch}</span>
      ))}
      {say.n > 0 && <b key={say.n} className="say">{say.t}</b>}
    </div>
  );
}

// Hamster kecil dengan suasana berbeda di tiap judul bagian
function Buddy({ mood }) {
  const sleep = mood === "sleep";
  const nibble = mood === "nibble";
  return (
    <svg className={`buddy ${mood}`} viewBox={sleep ? "0 0 130 70" : "0 0 120 110"} aria-hidden="true">
      {sleep ? <Sleeper /> : <Hamster still={nibble} seed={nibble} nibble={nibble} />}
      {sleep && (
        <g className="zz" fill={INK} fontWeight="800">
          <text x="98" y="20" fontSize="15">z</text>
          <text x="112" y="9" fontSize="10">z</text>
        </g>
      )}
    </svg>
  );
}

function Head({ mood, children }) {
  return (
    <div className="hrow">
      <h2>{children}</h2>
      <Buddy mood={mood} />
    </div>
  );
}

// Grafik kontribusi GitHub (data langsung dari API publik, digambar dengan palet situs)
const GH_USER = "MikeTri05";
const GREENS = ["#ECE8F6", "#B7E4C7", "#74C69D", "#40916C", "#1B4332"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Contributions() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(false);
  const [tip, setTip] = useState(null);
  const scroller = useRef(null);
  useEffect(() => {
    let dead = false;
    fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => !dead && setData(d))
      .catch(() => !dead && setErr(true));
    return () => { dead = true; };
  }, []);
  useEffect(() => {
    if (data && scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  const profile = `https://github.com/${GH_USER}`;
  if (err) return <p className="gh-msg">Couldn't load activity right now. <a href={profile} target="_blank" rel="noreferrer">See it on GitHub ↗</a></p>;
  if (!data) return <div className="gh-card gh-loading" aria-busy="true">Loading GitHub activity…</div>;

  const days = data.contributions;
  const start = new Date(days[0].date + "T00:00:00").getDay();
  const C = 12, G = 3, top = 18, left = 30;
  const weeks = Math.ceil((days.length + start) / 7);
  const W = left + weeks * (C + G), H = top + 7 * (C + G);
  const cells = days.map((d, i) => ({ ...d, w: Math.floor((i + start) / 7), r: (i + start) % 7 }));
  const months = cells.filter((c) => c.date.endsWith("-01") || c === cells[0])
    .map((c) => ({ x: left + c.w * (C + G), m: MONTHS[Number(c.date.slice(5, 7)) - 1] }))
    .filter((m, i, a) => i === 0 || m.x - a[i - 1].x > 24);
  const active = days.filter((d) => d.count).length;
  const best = days.reduce((a, d) => (d.count > a.count ? d : a), days[0]);
  let streak = 0;
  for (let i = days.length - 1; i >= 0 && days[i].count; i--) streak++;
  const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="gh-card">
      <div className="gh-stats">
        <div><b>{data.total.lastYear}</b><span>contributions in the last year</span></div>
        <div><b>{active}</b><span>active days</span></div>
        <div><b>{best.count}</b><span>best day{best.count ? `, ${fmt(best.date)}` : ""}</span></div>
        <div><b>{streak}</b><span>day streak</span></div>
      </div>
      <div className="gh-scroll" ref={scroller}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: W }} role="img" aria-label={`${data.total.lastYear} GitHub contributions in the last year across ${active} active days`}
          onMouseLeave={() => setTip(null)}>
          {months.map((m) => <text key={m.x} x={m.x} y="11" className="gh-lbl">{m.m}</text>)}
          {[[1, "Mon"], [3, "Wed"], [5, "Fri"]].map(([r, n]) => <text key={n} x="0" y={top + r * (C + G) + 10} className="gh-lbl">{n}</text>)}
          {cells.map((c) => (
            <rect key={c.date} x={left + c.w * (C + G)} y={top + c.r * (C + G)} width={C} height={C} rx="3"
              fill={GREENS[c.level]} className="gh-cell"
              onMouseEnter={(e) => {
                const b = e.currentTarget.getBoundingClientRect(), p = scroller.current.parentNode.getBoundingClientRect();
                setTip({ x: b.left - p.left + C / 2, y: b.top - p.top, c });
              }} />
          ))}
        </svg>
      </div>
      {tip && (
        <div className="gh-tip" style={{ left: tip.x, top: tip.y }}>
          <b>{tip.c.count ? `${tip.c.count} contribution${tip.c.count > 1 ? "s" : ""}` : "No contributions"}</b> on {fmt(tip.c.date)}
        </div>
      )}
      <div className="gh-foot">
        <a href={profile} target="_blank" rel="noreferrer">@{GH_USER} on GitHub ↗</a>
        <span className="gh-legend">Less {GREENS.map((g) => <i key={g} style={{ background: g }} />)} More</span>
      </div>
    </div>
  );
}

// Panggung 3D tiap proyek: layar utama di depan, splash di belakang, ikon aplikasi melayang
function ProjectStage({ p }) {
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", `${((e.clientX - r.left) / r.width - 0.5) * 18}deg`);
    e.currentTarget.style.setProperty("--ry", `${-((e.clientY - r.top) / r.height - 0.5) * 12}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  const { screen, splash, icon } = p;
  return (
    <div className="pstage" onPointerMove={tilt} onPointerLeave={untilt}>
      <div className="pscene">
        <span className="pshadow" aria-hidden="true" />
        <div className="pphone pback" style={{ aspectRatio: screen.ratio }}>
          {splash.src ? (
            <img src={splash.src} alt={splash.alt} loading="lazy" />
          ) : (
            <div className="psplash" style={{ background: splash.bg }} aria-hidden="true"><img src={splash.logo} alt="" loading="lazy" /></div>
          )}
        </div>
        <div className="pphone pfront" style={{ aspectRatio: screen.ratio }}>
          <img src={screen.src} alt={screen.alt} loading="lazy" />
        </div>
        <span className="picon" aria-hidden="true"
          style={{ backgroundImage: `url("${icon.src}")`, backgroundSize: icon.size, backgroundPosition: icon.pos, backgroundColor: icon.bg || "transparent" }} />
      </div>
    </div>
  );
}

// Kartu proyek ringkas: panggung 3D di atas, detail bisa dibuka
function ProjectCard({ p }) {
  const [open, setOpen] = useState(false);
  const id = `pd-${p.name.replace(/\W+/g, "")}`;
  return (
    <article className="project" style={{ background: p.bg }}>
      {p.screen && <ProjectStage p={p} />}
      <div className="pinfo">
        <div className="ptitle">
          <h3>{p.name}</h3>
          <span className="pstatus"><i />{p.status}</span>
        </div>
        <p className="pdesc">{p.desc}</p>
        <ul className="ptech">{p.tech.map((x) => <li key={x}>{x}</li>)}</ul>
        <div className="pact">
          {p.link && <a className="btn plink" href={p.link} target="_blank" rel="noreferrer">GitHub ↗</a>}
          <button className="pmore" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
            Details <span aria-hidden="true">▾</span>
          </button>
        </div>
        {open && (
          <dl id={id} className="pdl">
            {p.rows.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}

// Footer bertema liang hamster: jam Medan langsung, hamster tidur saat malam di Medan
const WAVE = "M0 40V22" + Array.from({ length: 24 }, (_, i) => `Q${i * 50 + 25} ${i % 2 ? 4 : 10} ${i * 50 + 50} 22`).join("") + "V40Z";

function Footer({ t }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });
  const hour = Number(time.slice(0, 2));
  const awake = hour >= 7 && hour < 23;
  const social = [["Email", LINKS.email], ["GitHub", LINKS.github], ["LinkedIn", LINKS.linkedin], ["Instagram", LINKS.instagram]];
  return (
    <footer className="foot">
      <svg className="wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
      <div className="foot-in">
        <div className="fbrand">
          <a href="#top" className="logo"><svg viewBox="0 6 120 80" width="38" aria-hidden="true"><Hamster still /></svg>Mikiee.</a>
          <p className="fname">Michael Tri Patriot Zai</p>
          <p className="ftag">{X.quote}</p>
          <div className="clock">
            <div className="burrow">
              <svg viewBox={awake ? "0 0 120 110" : "0 0 130 70"} aria-hidden="true">{awake ? <Hamster still /> : <Sleeper />}</svg>
            </div>
            <div>
              <b>{time} <small>WIB</small></b>
              <span>Medan, Indonesia · {awake ? "probably awake" : "probably asleep"}</span>
            </div>
          </div>
        </div>
        <nav className="fcol" aria-label="Footer">
          <h4>Explore</h4>
          {t.nav.map((n, i) => <a key={n} href={`#${IDS[i]}`}>{n}</a>)}
        </nav>
        <div className="fcol">
          <h4>What I can help with</h4>
          <ul className="svc">
            {t.services.map(([name, desc], i) => (
              <li key={name}><span className="num">0{i + 1}</span><div><b>{name}</b><small>{desc}</small></div></li>
            ))}
          </ul>
        </div>
        <div className="fcol">
          <h4>Find me</h4>
          {social.map(([n, href]) => (
            <a key={n} href={href} {...(n === "Email" ? {} : { target: "_blank", rel: "noreferrer" })}>{n} <span aria-hidden="true">↗</span></a>
          ))}
        </div>
      </div>
      <div className="foot-bot">
        <span>© {now.getFullYear()} Michael Tri Patriot Zai · {t.foot}</span>
        <button className="totop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Hop to top <span aria-hidden="true">↑</span></button>
      </div>
    </footer>
  );
}

// Biji bunga matahari melayang pelan di latar
function Drift() {
  return (
    <div className="drift" aria-hidden="true">
      {SEEDS.map(([x, d, delay], i) => (
        <span key={i} className="seed"
          style={{ left: `${x}%`, animationDuration: `${d}s`, animationDelay: `${delay}s`, "--sw": `${i % 2 ? 40 : -40}px` }} />
      ))}
    </div>
  );
}

export default function App() {
  const [ri, setRi] = useState(0);
  const [music, setMusic] = useState(false);
  const [kind, setKind] = useState("game");
  const [file, setFile] = useState(false);

  useEffect(() => {
    audio.on = music;
    if (!music) return;
    let stopSynth = null, dead = false;
    const a = new Audio(TRACK);
    a.loop = true;
    a.volume = 0.6;
    const fallback = () => { if (!dead && !stopSynth) { setFile(false); stopSynth = startMusic(kind); } };
    a.addEventListener("error", fallback);
    a.addEventListener("playing", () => !dead && setFile(true));
    a.play().catch(fallback);
    return () => {
      dead = true;
      a.removeEventListener("error", fallback);
      a.pause();
      if (stopSynth) stopSynth();
    };
  }, [music, kind]);
  const [photoOk, setPhotoOk] = useState(true);
  const [flip, setFlip] = useState(false);
  const t = T;
  const bpm = file ? TRACK_BPM : kind === "game" ? 140 : 84;
  const stash = [...new Set(t.skills.flatMap(([, it]) => it))];
  const stashA = stash.slice(0, 5);
  const stashB = stash.slice(5);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onTop = () => window.scrollY < 200 && setActive("top");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onTop); };
  }, []);

  useEffect(() => {
    const id = setInterval(() => setRi((i) => i + 1), 2300);
    return () => clearInterval(id);
  }, []);

  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${x * 16}deg`);
    e.currentTarget.style.setProperty("--ry", `${-y * 10}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div className={`app${music ? " groove" : ""}`} style={{ "--beat": `${60 / bpm}s` }}>
      <style>{css}</style>
      <Drift />
      <Hopper />

      <header className="nav">
        <a href="#top" className="logo"><svg viewBox="0 6 120 80" width="38" aria-hidden="true"><Hamster still /></svg>Mikiee.</a>
        <nav>
          {t.nav.map((n, i) => (
            <a key={n} href={`#${IDS[i]}`} className={active === IDS[i] ? "on" : ""}>{n}</a>
          ))}
        </nav>
        <button className="mbtn" aria-pressed={music} onClick={() => setMusic((m) => !m)}>
          <span className="eq" aria-hidden="true"><i /><i /><i /></span>
          {X.music}
        </button>
        {music && !file && (
          <button className="mbtn trk" onClick={() => setKind((k) => (k === "game" ? "lofi" : "game"))} title="Switch track">
            {kind === "game" ? "Game" : "Lo-fi"}
          </button>
        )}
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="hello">{t.hello}</p>
            <h1>Michael Tri Patriot Zai</h1>
            <p className="role">{t.role}</p>
            <p className="intro">{t.intro}</p>
            <p className="rel">{X.iam} <span className="word" key={ri}>{X.roles[ri % X.roles.length]}</span></p>
            <div className="ctas">
              <a className="btn solid" href="#projects">{t.cta1}</a>
              <a className="btn" href="#contact">{t.cta2}</a>
            </div>
          </div>
          <div className="hero-photo" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="scene">
              <div className="floor" aria-hidden="true" />
              <div className={`card3d${flip ? " flipped" : ""}`}>
                <span className="slab sl2" aria-hidden="true" />
                <span className="slab sl1" aria-hidden="true" />
                <Peek />
                <div className="flipper">
                  <div className="face front">
                    {photoOk ? (
                      <img src="/profile.jpeg" alt="Michael Tri Patriot Zai" onError={() => setPhotoOk(false)} />
                    ) : (
                      <span className="initials">MZ</span>
                    )}
                  </div>
                  <div className="face back">
                    <span className="badge">MZ</span>
                    <b>Michael Tri Patriot Zai</b>
                    <span>Mobile Developer</span>
                    <span>Flutter · Dart</span>
                    <span>Medan, Indonesia</span>
                    <span className="status"><i />{t.sticker}</span>
                  </div>
                </div>
              </div>
              <Phone />
              <span className="chip c1">Flutter</span>
              <span className="chip c2">Dart</span>
              <span className="chip c3"><i className="dot" />{t.sticker}</span>
            </div>
            <button className="flipbtn" aria-pressed={flip} onClick={() => setFlip((f) => !f)}>
              {flip ? "Show photo" : "Flip card"} ↻
            </button>
            <Wheel />
          </div>
        </section>

        <section id="about" className="sec">
          <Head mood="sleep">{t.aboutT}</Head>
          <div className="prose">
            {t.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <blockquote className="quote">{X.quote}</blockquote>
        </section>

        <section id="skills" className="sec">
          <Head mood="nibble">{t.skillT}</Head>
          <div className="skills">
            {t.skills.map(([title, items], i) => (
              <div key={title} className={`skill s${i}`} style={{ background: TINTS[i] }}>
                <h3>{title}</h3>
                <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
          <h3 className="sub-h">{X.stashT}</h3>
          <div className="marq" aria-hidden="true">
            {[stashA, stashB].map((row, r) => (
              <div key={r} className={`mqrow${r ? " rev" : ""}`}>
                <div className="mqtrack">
                  {Array.from({ length: 8 }, () => row).flat().map((sk, i) => (
                    <span key={i} className="mq" style={{ background: TINTS[i % 4] }}>{sk}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="sec">
          <Head mood="run">{t.projT}</Head>
          <div className="projects">
            {t.projects.map((p) => <ProjectCard key={p.name} p={p} />)}
          </div>
          <h3 className="sub-h">GitHub activity</h3>
          <Contributions />
        </section>

        <section id="experience" className="sec">
          <Head mood="run">{t.expT}</Head>
          <ol className="timeline">
            {t.exp.map(([role, org, when, desc]) => (
              <li key={role}>
                <span className="when">{when}</span>
                <h3>{role}</h3>
                <p className="org">{org}</p>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
          <h3 className="sub-h">{t.certT}</h3>
          <ul className="certs">
            {t.certs.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section id="contact" className="sec contact">
          <Head mood="nibble">{t.contactT}</Head>
          <p>{t.contactP}</p>
          <div className="ctas">
            <a className="btn solid" href={LINKS.email}>Email</a>
            <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </section>
      </main>

      <Footer t={t} />

    </div>
  );
}

/* ---------- STYLE ---------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Figtree:wght@400;600&display=swap');
:root{
  --bg:#F7F3FF; --ink:#2E1A6B; --muted:#625A98;
  --lilac:#DDD6FF; --mint:#CFEFE0; --peach:#FFDCC4; --butter:#FFEBAE; --pink:#FFD0E2;
}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:96px}
body{background:radial-gradient(60vw 50vh at 85% 8%,#E8DEFF 0,transparent 70%),radial-gradient(55vw 55vh at 5% 95%,#FFE6D2 0,transparent 70%),var(--bg);background-attachment:fixed;color:var(--ink);font-family:'Figtree',system-ui,sans-serif;line-height:1.65;font-size:17px}
h1,h2,h3,.logo{font-family:'Bricolage Grotesque',system-ui,sans-serif;line-height:1.05;letter-spacing:-.02em}
a{color:inherit}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px;border-radius:8px}
.app{max-width:1080px;margin:0 auto;padding:0 20px;position:relative;z-index:1}

.nav{position:sticky;top:12px;z-index:5;display:flex;align-items:center;gap:20px;margin-top:12px;padding:8px 10px 8px 14px;background:#fff;border:2px solid var(--ink);border-radius:99px;box-shadow:0 4px 0 var(--lilac)}
.logo{font-weight:800;font-size:22px;text-decoration:none;margin-right:auto}
.nav nav{display:flex;gap:20px}
.nav nav a{text-decoration:none;color:var(--muted);font-weight:600;font-size:15px}
.nav nav a:hover{color:var(--ink)}

.hero{display:grid;grid-template-columns:1.25fr 1fr;gap:40px;align-items:center;padding:120px 0 80px}
.hello{font-weight:600;color:var(--muted);margin-bottom:10px}
h1{font-size:clamp(46px,8vw,92px);font-weight:800}
.role{font:500 clamp(20px,2.6vw,28px)/1.25 'Bricolage Grotesque';margin:22px 0 12px}
.intro{color:var(--muted);max-width:46ch}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.btn{display:inline-block;padding:12px 22px;border-radius:99px;border:2px solid var(--ink);font-weight:600;text-decoration:none;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.solid{background:var(--ink);color:#fff}

.initials{font:800 80px 'Bricolage Grotesque';color:var(--ink)}
.chip{position:absolute;padding:8px 16px;border-radius:99px;font-weight:600;font-size:15px;border:2px solid var(--ink);animation:pop .5s cubic-bezier(.3,1.6,.5,1) both}
@keyframes pop{from{opacity:0;scale:.6}to{opacity:1;scale:1}}

.sec{padding:56px 0}
h2{font-size:clamp(32px,5vw,52px);font-weight:800;margin-bottom:28px}
.prose{max-width:62ch;display:grid;gap:14px;color:var(--muted)}

.skills{display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
.skill{border-radius:24px;padding:24px}
.s0{grid-column:span 2}.s1{grid-column:span 4}.s2{grid-column:span 3}.s3{grid-column:span 3}
.skill h3{font-size:22px;margin-bottom:14px}
.skill ul{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.skill li{background:rgba(255,255,255,.7);padding:5px 14px;border-radius:99px;font-weight:600;font-size:15px}

.project{background:var(--peach);border-radius:32px;padding:clamp(24px,4vw,44px);display:grid;grid-template-columns:1fr 1.3fr;gap:32px}
.project h3{font-size:clamp(28px,4vw,42px);font-weight:800}
.sub{margin-top:12px;color:var(--muted)}
.project dl{display:grid;gap:18px}
.project dt{font-weight:600;margin-bottom:2px}
.project dd{margin:0;color:var(--muted)}
.projects{display:grid;gap:28px}
.projects{grid-template-columns:1fr 1fr;align-items:start}
.project{grid-template-columns:1fr;gap:6px;padding:10px 22px 24px}
.project h3{font-size:28px}
.ptitle{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.pstatus{display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,.75);border:1.5px solid var(--ink);border-radius:99px;padding:3px 11px;font-size:13px;font-weight:600}
.pstatus i{width:8px;height:8px;border-radius:50%;background:#22A55B;box-shadow:0 0 0 3px rgba(34,165,91,.25)}
.pdesc{color:var(--muted);margin-top:8px;font-size:16px;line-height:1.55}
.ptech{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.ptech li{background:rgba(255,255,255,.7);padding:3px 11px;border-radius:99px;font-weight:600;font-size:13px}
.pact{display:flex;align-items:center;gap:10px;margin-top:18px}
.pact .plink{margin-top:0}
.pmore{border:0;background:none;font:600 15px 'Figtree',sans-serif;color:var(--ink);cursor:pointer;padding:8px 10px;border-radius:99px}
.pmore:hover{background:rgba(255,255,255,.6)}
.pmore span{display:inline-block;transition:transform .2s}
.pmore[aria-expanded=true] span{transform:rotate(180deg)}
.pdl{display:grid;gap:12px;margin-top:16px;padding-top:16px;border-top:1.5px dashed rgba(46,26,107,.3);animation:pdin .3s ease-out}
@keyframes pdin{from{opacity:0;transform:translateY(-6px)}}
.pstage{position:relative;height:320px;perspective:1100px;--rx:0deg;--ry:0deg}
.pscene{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateY(var(--rx)) rotateX(var(--ry));transition:transform .25s ease-out}
.pshadow{position:absolute;left:12%;right:8%;bottom:4px;height:40px;border-radius:50%;background:radial-gradient(closest-side,rgba(46,26,107,.28),transparent);transform:rotateX(70deg) translateZ(-40px)}
.pphone{position:absolute;width:118px;border:5px solid var(--ink);border-radius:24px;overflow:hidden;background:#fff;box-shadow:-14px 24px 34px -16px rgba(46,26,107,.55)}
.pphone img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.pphone.pfront{left:42%;top:30px;transform:rotateY(-20deg) rotateX(4deg) translateZ(50px);animation:pfloat 6s ease-in-out infinite}
@keyframes pfloat{50%{transform:rotateY(-20deg) rotateX(4deg) translateZ(50px) translateY(-12px)}}
.pphone.pback{left:18%;top:46px;transform:rotateY(-20deg) rotateX(4deg) translateZ(-70px) scale(.92);filter:saturate(.9)}
.psplash{width:100%;height:100%;display:grid;place-items:center}
.psplash img{width:46%;height:auto;border-radius:22%}
.picon{position:absolute;right:6%;top:18px;width:58px;height:58px;border-radius:17px;border:3px solid var(--ink);background-repeat:no-repeat;box-shadow:4px 4px 0 var(--ink);transform:translateZ(120px) rotate(9deg)}
.project:hover .pphone.pfront{animation-play-state:paused}
.plink{margin-top:20px;background:#fff;font-size:15px;padding:8px 18px}

.timeline{list-style:none;padding:0 0 0 22px;border-left:3px solid var(--lilac);display:grid;gap:30px}
.timeline li{position:relative}
.timeline li::before{content:"";position:absolute;left:-31px;top:6px;width:15px;height:15px;border-radius:50%;background:var(--ink);border:3px solid var(--bg)}
.when{font-weight:600;font-size:14px;background:var(--butter);padding:3px 12px;border-radius:99px}
.timeline h3{font-size:24px;margin:10px 0 2px}
.org{font-weight:600}
.timeline p:last-child{color:var(--muted);max-width:60ch;margin-top:6px}
.sub-h{font-size:26px;margin:48px 0 14px}
.certs{display:flex;flex-wrap:wrap;gap:10px;list-style:none;padding:0}
.certs li{background:var(--mint);padding:8px 16px;border-radius:99px;font-weight:600;font-size:15px}

.contact{background:var(--lilac);border-radius:32px;padding:clamp(28px,5vw,56px);margin:40px 0}
.contact p{color:var(--muted)}
.foot{position:relative;background:var(--ink);color:#E9E4FF;border-radius:0 0 32px 32px;margin:70px 0 40px;padding:20px clamp(22px,4vw,48px) 26px}
.wave{position:absolute;left:0;right:0;top:-39px;width:100%;height:40px;fill:var(--ink)}
.foot-in{display:grid;grid-template-columns:1.3fr .8fr 1.4fr .9fr;gap:32px;padding:20px 0 30px}
.foot .logo{color:#fff;font-size:24px}
.fname{font-weight:600;margin-top:14px;color:#fff}
.ftag{opacity:.75;font-size:15px;max-width:26ch;margin-top:4px}
.clock{display:flex;align-items:center;gap:12px;margin-top:20px;background:rgba(255,255,255,.07);border:1px dashed rgba(255,255,255,.25);border-radius:18px;padding:10px 14px;width:max-content;max-width:100%}
.burrow{width:58px;height:46px;border-radius:50% 50% 12px 12px;background:#4A3290;display:grid;place-items:end center;overflow:hidden;flex:none}
.burrow svg{width:46px;display:block}
.clock b{display:block;font:800 22px/1 'Bricolage Grotesque',sans-serif;color:var(--butter)}
.clock small{font-size:12px;opacity:.8}
.clock span{font-size:13px;opacity:.8}
.fcol{display:flex;flex-direction:column;gap:10px}
.fcol h4{font:600 13px 'Figtree',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--butter);margin-bottom:4px}
.fcol a{text-decoration:none;opacity:.85;width:max-content;transition:opacity .15s,transform .15s}
.fcol a:hover{opacity:1;transform:translateX(4px);color:var(--butter)}
.svc{list-style:none;padding:0;display:grid;gap:12px}
.svc li{display:flex;gap:12px;align-items:flex-start}
.num{font:800 12px 'Bricolage Grotesque',sans-serif;background:var(--mint);color:var(--ink);border-radius:8px;padding:3px 7px;margin-top:3px}
.svc b{display:block;color:#fff;font-weight:600;line-height:1.3}
.svc small{display:block;opacity:.7;font-size:13px;line-height:1.4;margin-top:2px}
.num{flex:none;min-width:28px;text-align:center}
.foot-bot{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center;border-top:1px dashed rgba(255,255,255,.25);padding-top:20px;font-size:14px;opacity:.9}
.totop{border:2px solid var(--butter);background:var(--butter);color:var(--ink);font:600 14px 'Figtree',sans-serif;padding:8px 18px;border-radius:99px;cursor:pointer;box-shadow:3px 3px 0 #fff;transition:transform .15s}
.totop:hover{transform:translateY(-3px)}
.totop:hover span{display:inline-block;animation:jump .45s ease-out}

.wheel{position:absolute;right:-30px;bottom:-44px;width:92px}
.ring{transform-origin:70px 70px;animation:spin 6s linear infinite}
.hbody{transform-box:fill-box;transform-origin:50% 100%;animation:bob .3s ease-in-out infinite alternate}
.leg{transform-box:fill-box;transform-origin:center;animation:step .28s ease-in-out infinite alternate}
.l2{animation-delay:.14s}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes bob{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes step{from{transform:translateY(0)}to{transform:translateY(-4px)}}

.drift{position:fixed;inset:0;overflow:hidden;z-index:-1;pointer-events:none}
.seed{position:absolute;top:0;width:11px;height:19px;border-radius:50%;background:var(--butter);border:2px solid var(--ink);opacity:.75;animation:drift linear infinite}
.seed::after{content:"";position:absolute;left:50%;top:2px;bottom:2px;width:2px;margin-left:-1px;background:var(--ink);opacity:.35}
@keyframes drift{from{transform:translate(0,105vh) rotate(0)}to{transform:translate(var(--sw),-12vh) rotate(360deg)}}
.chip,.wheel{z-index:2}
.peek{position:absolute;left:50%;top:-30%;width:62%;translate:-50% 0;cursor:pointer;transform:translateZ(-4px)}
.peek svg{display:block;width:100%;overflow:visible}
.jump{animation:jump .45s ease-out}
@keyframes jump{30%{transform:translateY(-16px)}60%{transform:translateY(2px) scale(1.04,.96)}}
.burst{position:absolute;inset:0;pointer-events:none}
.burst span{position:absolute;left:50%;top:40%;width:10px;height:17px;border-radius:50%;background:var(--butter);border:2px solid var(--ink);animation:fly .8s ease-out forwards}
@keyframes fly{to{transform:translate(var(--dx),var(--dy)) rotate(240deg);opacity:0}}
.say{position:absolute;top:-8px;right:-24%;background:#fff;border:2px solid var(--ink);border-radius:16px;padding:4px 12px;font-size:14px;white-space:nowrap;animation:sayin 1.5s forwards}
@keyframes sayin{0%{opacity:0;scale:.5}15%{opacity:1;scale:1}80%{opacity:1}100%{opacity:0}}
.ear{transform-box:fill-box;transform-origin:50% 90%}
.e2{animation:wig 3.4s ease-in-out infinite}
@keyframes wig{0%,80%,100%{transform:rotate(0)}88%{transform:rotate(14deg)}94%{transform:rotate(-8deg)}}
.eye{transform-box:fill-box;transform-origin:center;animation:blink 4.5s infinite}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
.rel{margin-top:18px;font-weight:600}
.word{display:inline-block;background:var(--mint);border:2px solid var(--ink);padding:1px 14px;border-radius:99px;animation:wordin .4s cubic-bezier(.3,1.6,.5,1)}
@keyframes wordin{from{opacity:0;transform:translateY(8px) scale(.9)}}

.logo{display:inline-flex;align-items:center;gap:8px}
.nav nav{gap:4px}
.nav nav a{padding:6px 14px;border-radius:99px;transition:background .2s}
.nav nav a.on{background:var(--butter);color:var(--ink)}
.skill,.project,.contact{border:2px solid var(--ink);box-shadow:5px 5px 0 var(--ink);transition:transform .2s,box-shadow .2s}
.skill:hover,.project:hover{transform:translate(-3px,-3px);box-shadow:8px 8px 0 var(--ink)}
.hrow{display:flex;align-items:center;gap:14px;margin-bottom:28px}
.hrow h2{margin:0}
.buddy{width:78px;flex:none;overflow:visible}
.sleep .leg,.sleep .hbody,.nibble .leg{animation:none}
.sleep .eye{animation:none;transform:scaleY(.12)}
.nib{transform-box:fill-box;transform-origin:center;animation:nib .35s ease-in-out infinite alternate}
@keyframes nib{to{transform:translateY(2px) scale(1,.9)}}
.zz text{transform-box:fill-box;animation:zz 2.4s ease-in-out infinite}
.zz text:nth-child(2){animation-delay:1.2s}
@keyframes zz{0%{opacity:0;transform:translateY(8px)}50%{opacity:1}100%{opacity:0;transform:translateY(-8px)}}
.quote{margin:32px 0 0;max-width:20em;background:var(--ink);color:#F7F3FF;border-radius:28px;padding:28px 32px;font:800 clamp(22px,3.4vw,34px)/1.15 'Bricolage Grotesque',sans-serif;box-shadow:6px 6px 0 var(--peach)}
.marq{display:grid;gap:8px;mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.mqrow{overflow:hidden;padding:6px 0}
.mqtrack{display:flex;gap:10px;width:max-content;animation:mq 40s linear infinite}
.rev .mqtrack{animation-direction:reverse}
.mqrow:hover .mqtrack{animation-play-state:paused}
@keyframes mq{to{transform:translateX(-50%)}}
.mq{padding:8px 18px;border:2px solid var(--ink);border-radius:99px;font-weight:600;white-space:nowrap}

.hopper{position:fixed;right:16px;bottom:20px;width:84px;z-index:7;visibility:hidden;transform-origin:0 0;cursor:pointer}
.hopper svg{display:block;width:100%;overflow:visible}
.hopper.land svg{animation:jump .45s ease-out}
.hopper .say{right:100%;left:auto;top:6px;margin-right:6px}

.mbtn{display:inline-flex;align-items:center;gap:8px;border:2px solid var(--ink);background:#fff;color:var(--ink);font:600 13px 'Figtree',sans-serif;padding:5px 12px;border-radius:99px;cursor:pointer;animation:ring 2.4s ease-out 4}
.mbtn[aria-pressed=true]{background:var(--butter);animation:none}
@keyframes ring{0%{box-shadow:0 0 0 0 rgba(46,26,107,.35)}70%,100%{box-shadow:0 0 0 10px rgba(46,26,107,0)}}
.eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px}
.eq i{width:3px;height:4px;background:var(--ink);border-radius:2px}
.groove .eq i{animation:eq .5s ease-in-out infinite alternate}
.groove .eq i:nth-child(2){animation-delay:.15s}
.groove .eq i:nth-child(3){animation-delay:.3s}
@keyframes eq{to{height:12px}}
.trk{animation:none}
@keyframes nod{from{transform:translateY(0)}to{transform:translateY(-5px) rotate(1.5deg)}}
.groove .peek svg:not(.jump),.groove .hopper:not(.land) svg,.groove .buddy:not(.sleep){animation:nod var(--beat,.714s) ease-in-out infinite alternate}
.hopper .note{position:absolute;left:50%;bottom:75%;font-size:20px;font-weight:800;color:var(--ink);opacity:0;pointer-events:none}
.groove .hopper .note{animation:noteUp 2.4s linear infinite}
@keyframes noteUp{0%{opacity:0;transform:translate(0,0)}15%{opacity:1}100%{opacity:0;transform:translate(var(--nx),-80px) rotate(20deg)}}

/* ---------- GITHUB ---------- */
.gh-card{position:relative;background:#fff;border:2px solid var(--ink);border-radius:28px;box-shadow:5px 5px 0 var(--ink);padding:clamp(18px,3vw,28px)}
.gh-loading,.gh-msg{color:var(--muted)}
.gh-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px}
.gh-stats div{background:var(--bg);border-radius:16px;padding:10px 14px}
.gh-stats b{display:block;font:800 28px/1.1 'Bricolage Grotesque',sans-serif}
.gh-stats span{font-size:13px;color:var(--muted)}
.gh-scroll{overflow-x:auto;padding-bottom:6px}
.gh-scroll svg{display:block}
.gh-lbl{font:600 10px 'Figtree',sans-serif;fill:var(--muted)}
.gh-cell{stroke:rgba(46,26,107,.08);stroke-width:1}
.gh-cell:hover{stroke:var(--ink);stroke-width:2}
.gh-tip{position:absolute;transform:translate(-50%,calc(-100% - 8px));background:var(--ink);color:#fff;font-size:12px;padding:6px 10px;border-radius:10px;white-space:nowrap;pointer-events:none;z-index:3}
.gh-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;font-size:13px;color:var(--muted)}
.gh-foot a{font-weight:600;color:var(--ink)}
.gh-legend{display:inline-flex;align-items:center;gap:4px}
.gh-legend i{width:12px;height:12px;border-radius:3px;border:1px solid rgba(46,26,107,.08)}

/* ---------- HERO 3D ---------- */
.hero{grid-template-columns:1.1fr 1fr}
.hero-photo{position:relative;justify-self:center;width:400px;height:400px;perspective:1100px}
.scene{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateY(var(--rx,0deg)) rotateX(var(--ry,0deg));transition:transform .25s ease-out}
.floor{position:absolute;left:-10%;right:-10%;bottom:-6%;height:160px;transform:rotateX(78deg) translateZ(-60px);border-radius:50%;background:radial-gradient(closest-side,rgba(185,174,245,.55),transparent),repeating-linear-gradient(90deg,rgba(46,26,107,.14) 0 2px,transparent 2px 28px),repeating-linear-gradient(0deg,rgba(46,26,107,.14) 0 2px,transparent 2px 28px);mask-image:radial-gradient(closest-side,#000 40%,transparent)}
.card3d{position:absolute;left:8px;top:70px;width:200px;aspect-ratio:4/5;transform-style:preserve-3d;transform:rotateY(14deg) rotateX(4deg)}
.slab{position:absolute;inset:0;border-radius:26px;border:2px solid var(--ink)}
.sl1{background:var(--peach);transform:translate3d(10px,10px,-16px)}
.sl2{background:var(--mint);transform:translate3d(20px,20px,-32px)}
.flipper{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.3,1.3,.5,1)}
.flipped .flipper{transform:rotateY(180deg)}
.face{position:absolute;inset:0;border-radius:26px;border:2px solid var(--ink);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 18px 30px -12px rgba(46,26,107,.45)}
.front{background:var(--lilac);display:grid;place-items:center}
.front img{width:100%;height:100%;object-fit:cover}
.front::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.35) 0,transparent 35%);pointer-events:none}
.back{transform:rotateY(180deg);background:var(--ink);color:#F7F3FF;padding:20px;display:flex;flex-direction:column;gap:4px;font-size:14px}
.back b{font:800 20px/1.1 'Bricolage Grotesque',sans-serif;margin:6px 0 4px}
.back span{opacity:.85}
.badge{width:46px;height:46px;border-radius:14px;background:var(--butter);color:var(--ink);display:grid;place-items:center;font:800 18px 'Bricolage Grotesque';opacity:1!important}
.status{margin-top:auto;display:inline-flex;align-items:center;gap:8px;font-weight:600;opacity:1!important}
.status i,.dot{width:9px;height:9px;border-radius:50%;background:#3DDC84;box-shadow:0 0 0 3px rgba(61,220,132,.3);display:inline-block}
.dot{margin-right:8px;vertical-align:1px}
.phone-wrap{position:absolute;right:0;top:8px;width:150px;transform-style:preserve-3d;transform:rotateY(-20deg) rotateX(4deg) translateZ(40px)}
.phone{aspect-ratio:9/18.5;background:#fff;border:3px solid var(--ink);border-radius:28px;padding:22px 11px 11px;display:flex;flex-direction:column;gap:8px;font-size:10px;box-shadow:-10px 22px 30px -14px rgba(46,26,107,.5),inset 0 0 0 4px #F1ECFF;position:relative;animation:float 5s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-12px)}}
.notch{position:absolute;top:8px;left:50%;width:40px;height:6px;margin-left:-20px;border-radius:9px;background:var(--ink)}
.ph-top{display:flex;justify-content:space-between;align-items:center}
.ph-top b{font:800 12px 'Bricolage Grotesque',sans-serif}
.ph-top span{background:var(--lilac);border-radius:9px;padding:0 7px;font-weight:600}
.ph-bal{background:var(--ink);color:#fff;border-radius:12px;padding:8px 10px;display:grid}
.ph-bal small{opacity:.7;font-size:9px}
.ph-bal strong{font:800 14px 'Bricolage Grotesque',sans-serif}
.ph-chart{display:flex;align-items:center;gap:8px}
.ph-chart svg{width:56px;flex:none;transform:rotate(-90deg)}
.ph-chart ul{list-style:none;padding:0;display:grid;gap:2px}
.ph-chart i{display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:4px}
.ph-row{display:flex;justify-content:space-between;background:#F7F3FF;border-radius:8px;padding:5px 8px}
.ph-row b{color:#C2410C}.ph-row b.in{color:#15803D}
.chip{position:absolute}
.c1{background:var(--mint);top:40px;left:-28px;transform:translateZ(70px) rotate(-8deg);animation-delay:.2s}
.c2{background:var(--butter);top:200px;right:-36px;transform:translateZ(90px) rotate(7deg);animation-delay:.35s}
.c3{background:var(--pink);bottom:6px;left:-10px;transform:translateZ(80px) rotate(-4deg);animation-delay:.5s}
.flipbtn{position:absolute;left:72px;bottom:-40px;border:2px solid var(--ink);background:#fff;color:var(--ink);font:600 13px 'Figtree',sans-serif;padding:5px 14px;border-radius:99px;cursor:pointer;z-index:3}
.flipbtn:hover{background:var(--butter)}

@media(max-width:760px){
  .mbtn{font-size:0;gap:0;padding:7px 10px}
  .mbtn.trk{font-size:12px;padding:5px 10px}
  .hopper{width:64px;bottom:14px;right:10px}
  .buddy{width:60px}
  .wheel{width:96px}
  .nav nav{display:none}
  .hero{grid-template-columns:1fr;padding-top:110px}
  .hero-photo{width:340px;height:330px;scale:.88;transform-origin:top center;margin-bottom:-30px}
  .card3d{width:180px;top:56px}
  .phone-wrap{width:130px}
  .skills{grid-template-columns:1fr}
  .s0,.s1,.s2,.s3{grid-column:auto}
  .project{grid-template-columns:1fr}
  .projects{grid-template-columns:1fr}
  .foot-in{grid-template-columns:1fr 1fr}
  .gh-stats{grid-template-columns:1fr 1fr}
  .fbrand,.foot-in .fcol:nth-child(3){grid-column:1/-1}
  .foot-in .fcol:nth-child(3){order:3}
  .foot-bot{padding-right:70px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
