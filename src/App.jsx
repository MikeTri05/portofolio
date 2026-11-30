import { useState, useEffect, useRef } from "react";

/* ---------- KONTEN (edit di sini) ---------- */
const LINKS = {
  github: "https://github.com/MikeTri05",
  linkedin: "https://linkedin.com/in/michael-zai",
  email: "mailto:zaimichael4@gmail.com",
};

const T = {
  id: {
    nav: ["Tentang", "Skill", "Proyek", "Pengalaman", "Kontak"],
    hello: "Halo, aku",
    role: "Mobile app developer yang peduli kualitas software.",
    intro:
      "Fresh graduate Computer Science Universitas Mikroskil. Aku membangun aplikasi Flutter dan memastikan aplikasinya benar-benar bisa diandalkan.",
    cta1: "Lihat karya",
    cta2: "Hubungi aku",
    sticker: "Sedang mengerjakan skripsi",
    aboutT: "Tentang aku",
    about: [
      "Aku lulusan S1 Computer Science di Universitas Mikroskil, Medan (2022–2026), dengan minat di software engineering, terutama pengembangan aplikasi mobile dengan Dart dan Flutter.",
      "Skripsiku membahas evaluasi model kualitas software: dari framework FURPS menuju metodologi non-functional requirement modern. Itu sebabnya aku suka memikirkan kualitas sejak requirement, bukan hanya saat testing.",
      "Sekarang aku juga memperdalam ekosistem web dan ERP.",
    ],
    skillT: "Skill",
    skills: [
      ["Mobile", ["Flutter", "Dart"]],
      ["Backend & database", ["Firebase", "Supabase", "Node.js"]],
      ["Web", ["React.js", "Node.js"]],
      ["Kualitas software", ["Software Testing", "SDLC", "Requirement Analysis"]],
    ],
    projT: "Proyek",
    projName: "Reliable Emergency Donor",
    projSub: "Aplikasi mobile untuk PMI Desa Hiliweto Gido, Kabupaten Nias",
    projRows: [
      ["Masalah", "Mencari pendonor darah saat darurat di desa sering lambat dan bergantung pada kabar dari mulut ke mulut."], // EDIT: sesuaikan dengan kondisi sebenarnya
      ["Solusi", "Aplikasi yang menghubungkan PMI dengan pendonor sehingga kebutuhan darurat bisa dijangkau lebih cepat."], // EDIT
      ["Teknologi", "Flutter, Dart"], // EDIT: tambah backend yang dipakai
      ["Status", "Dalam pengembangan sejak Oktober 2025"],
    ],
    expT: "Pengalaman",
    exp: [
      ["Teaching Assistant, Computer Science", "Universitas Mikroskil", "Sep 2025 – Sep 2026", "Mendampingi mahasiswa di mata kuliah Computer Science, termasuk kegiatan pengabdian peningkatan kompetensi guru SMA."],
      ["Staf Marketing", "Mikroskil Esport", "Sep 2025 – Sep 2026", "Mengurus promosi dan komunikasi komunitas esport kampus."],
      ["Studi Independen", "ASAH by Dicoding", "Satu semester", "Mempelajari React dan Back End JavaScript."],
    ],
    certT: "Sertifikat",
    certs: [
      "Intro to Software Engineering, RevoU (2025)",
      "Google I/O Extended Medan, GDG Medan (2025)",
      "Red Hat System Administration I (RH124) (2024)",
    ],
    contactT: "Ayo ngobrol",
    contactP: "Terbuka untuk peluang kerja, magang, dan kolaborasi.",
    foot: "Dibuat dengan React.",
  },
  en: {
    nav: ["About", "Skills", "Projects", "Experience", "Contact"],
    hello: "Hi, I'm",
    role: "A mobile app developer who cares about software quality.",
    intro:
      "Computer Science fresh graduate from Universitas Mikroskil. I build Flutter apps and make sure they can actually be relied on.",
    cta1: "See my work",
    cta2: "Get in touch",
    sticker: "Writing my thesis",
    aboutT: "About me",
    about: [
      "I hold a bachelor's degree in Computer Science from Universitas Mikroskil, Medan (2022–2026), with a focus on software engineering, especially mobile development with Dart and Flutter.",
      "My thesis evaluates software quality models, moving from the FURPS framework to modern non-functional requirement methods. That's why I think about quality from the requirements stage, not only at testing time.",
      "I'm also deepening my skills in the web and ERP ecosystem.",
    ],
    skillT: "Skills",
    skills: [
      ["Mobile", ["Flutter", "Dart"]],
      ["Backend & database", ["Firebase", "Supabase", "Node.js"]],
      ["Web", ["React.js", "Node.js"]],
      ["Software quality", ["Software Testing", "SDLC", "Requirement Analysis"]],
    ],
    projT: "Projects",
    projName: "Reliable Emergency Donor",
    projSub: "A mobile app for PMI (Indonesian Red Cross) Hiliweto Gido Village, Nias Regency",
    projRows: [
      ["Problem", "Finding blood donors in an emergency is slow in rural areas and relies on word of mouth."], // EDIT
      ["Solution", "An app that connects PMI with donors so urgent needs can be reached faster."], // EDIT
      ["Tech", "Flutter, Dart"], // EDIT
      ["Status", "In development since October 2025"],
    ],
    expT: "Experience",
    exp: [
      ["Teaching Assistant, Computer Science", "Universitas Mikroskil", "Sep 2025 – Sep 2026", "Supporting students in Computer Science courses, including a community program to strengthen high school teachers' skills."],
      ["Marketing Staff", "Mikroskil Esport", "Sep 2025 – Sep 2026", "Handled promotion and communication for the campus esport community."],
      ["Independent Study", "ASAH by Dicoding", "One semester", "Studied React and Back End JavaScript."],
    ],
    certT: "Certificates",
    certs: [
      "Intro to Software Engineering, RevoU (2025)",
      "Google I/O Extended Medan, GDG Medan (2025)",
      "Red Hat System Administration I (RH124) (2024)",
    ],
    contactT: "Let's talk",
    contactP: "Open to jobs, internships, and collaborations.",
    foot: "Built with React.",
  },
};

const IDS = ["about", "skills", "projects", "experience", "contact"];
const TINTS = ["var(--mint)", "var(--peach)", "var(--butter)", "var(--pink)"];

const EXTRA = {
  id: { music: "Musik", quote: "Membangun aplikasi yang berguna, bukan cuma jalan.", stashT: "Isi pipiku", iam: "Bisa kamu andalkan sebagai", roles: ["Flutter developer", "software tester", "pembelajar web"] },
  en: { music: "Music", quote: "Building apps that are useful, not just running.", stashT: "What's in my cheeks", iam: "You can count on me as a", roles: ["Flutter developer", "software tester", "web learner"] },
};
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
  } catch (e) {}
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
  const says = ["cit cit!", "squeak!", "*nyam nyam*", "halo!"];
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
  const [lang, setLang] = useState("id");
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
  const t = T[lang];
  const runner = useRef(null);
  const X = EXTRA[lang];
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
    e.currentTarget.style.setProperty("--rx", `${x * 12}deg`);
    e.currentTarget.style.setProperty("--ry", `${-y * 12}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  // Hamster berlari di bawah layar mengikuti scroll (berhenti saat scroll berhenti)
  useEffect(() => {
    let timer;
    let last = 0;
    const onScroll = () => {
      const el = runner.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      el.style.left = `calc((100% - 56px) * ${p})`;
      el.style.transform = window.scrollY < last ? "scaleX(-1)" : "scaleX(1)";
      last = window.scrollY;
      el.dataset.run = "true";
      clearTimeout(timer);
      timer = setTimeout(() => (el.dataset.run = "false"), 160);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`app${music ? " groove" : ""}`} style={{ "--beat": `${60 / bpm}s` }}>
      <style>{css}</style>
      <Drift />
      <Hopper />

      <header className="nav">
        <a href="#top" className="logo"><svg viewBox="0 6 120 80" width="38" aria-hidden="true"><Hamster still /></svg>mikiee.</a>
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
          <button className="mbtn trk" onClick={() => setKind((k) => (k === "game" ? "lofi" : "game"))} title="Ganti lagu / Switch track">
            {kind === "game" ? "Game" : "Lo-fi"}
          </button>
        )}
        <div className="lang" role="group" aria-label="Language">
          {["id", "en"].map((l) => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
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
            <Peek />
            <div className="arch">
              {photoOk ? (
                <img src="/profile.jpeg" alt="Michael Tri Patriot Zai" onError={() => setPhotoOk(false)} />
              ) : (
                <span className="initials">MZ</span>
              )}
            </div>
            <span className="chip c1">Flutter</span>
            <span className="chip c2">Dart</span>
            <span className="chip c3">{t.sticker}</span>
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
          <article className="project">
            <div>
              <h3>{t.projName}</h3>
              <p className="sub">{t.projSub}</p>
            </div>
            <dl>
              {t.projRows.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </article>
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
          </div>
        </section>
      </main>

      <footer>{t.foot}</footer>

      <div className="trail" aria-hidden="true" />
      <svg ref={runner} className="runner" viewBox="0 0 120 110" aria-hidden="true">
        <Hamster />
      </svg>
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
.lang{display:flex;background:var(--lilac);border-radius:99px;padding:3px}
.lang button{border:0;background:none;font:600 13px 'Figtree';color:var(--ink);padding:6px 12px;border-radius:99px;cursor:pointer}
.lang button[aria-pressed=true]{background:var(--ink);color:#fff}

.hero{display:grid;grid-template-columns:1.25fr 1fr;gap:40px;align-items:center;padding:120px 0 80px}
.hello{font-weight:600;color:var(--muted);margin-bottom:10px}
h1{font-size:clamp(46px,8vw,92px);font-weight:800}
.role{font:500 clamp(20px,2.6vw,28px)/1.25 'Bricolage Grotesque';margin:22px 0 12px}
.intro{color:var(--muted);max-width:46ch}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.btn{display:inline-block;padding:12px 22px;border-radius:99px;border:2px solid var(--ink);font-weight:600;text-decoration:none;transition:transform .15s}
.btn:hover{transform:translateY(-2px)}
.btn.solid{background:var(--ink);color:#fff}

.hero-photo{position:relative;justify-self:center;width:min(100%,340px)}
.arch{aspect-ratio:4/5;border-radius:999px 999px 28px 28px;background:var(--lilac);overflow:hidden;display:grid;place-items:center}
.arch img{width:100%;height:100%;object-fit:cover}
.initials{font:800 80px 'Bricolage Grotesque';color:var(--ink)}
.chip{position:absolute;padding:8px 16px;border-radius:99px;font-weight:600;font-size:15px;border:2px solid var(--ink);animation:pop .5s cubic-bezier(.3,1.6,.5,1) both}
.c1{background:var(--mint);top:14%;left:-14%;transform:rotate(-8deg);animation-delay:.2s}
.c2{background:var(--butter);top:44%;right:-12%;transform:rotate(7deg);animation-delay:.35s}
.c3{background:var(--pink);bottom:6%;left:-8%;transform:rotate(-4deg);animation-delay:.5s}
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
footer{text-align:center;color:var(--muted);padding:24px 0 40px;font-size:14px}

.wheel{position:absolute;right:-10%;bottom:-6%;width:120px}
.ring{transform-origin:70px 70px;animation:spin 6s linear infinite}
.hbody{transform-box:fill-box;transform-origin:50% 100%;animation:bob .3s ease-in-out infinite alternate}
.leg{transform-box:fill-box;transform-origin:center;animation:step .28s ease-in-out infinite alternate}
.l2{animation-delay:.14s}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes bob{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes step{from{transform:translateY(0)}to{transform:translateY(-4px)}}
.trail{position:fixed;left:0;right:0;bottom:0;height:5px;background:var(--lilac);z-index:5;pointer-events:none}
.runner{position:fixed;bottom:5px;left:0;width:56px;z-index:6;pointer-events:none}
.runner .hbody,.runner .leg{animation-play-state:paused}
.runner[data-run="true"] .hbody,.runner[data-run="true"] .leg{animation-play-state:running}

.drift{position:fixed;inset:0;overflow:hidden;z-index:-1;pointer-events:none}
.seed{position:absolute;top:0;width:11px;height:19px;border-radius:50%;background:var(--butter);border:2px solid var(--ink);opacity:.75;animation:drift linear infinite}
.seed::after{content:"";position:absolute;left:50%;top:2px;bottom:2px;width:2px;margin-left:-1px;background:var(--ink);opacity:.35}
@keyframes drift{from{transform:translate(0,105vh) rotate(0)}to{transform:translate(var(--sw),-12vh) rotate(360deg)}}
.arch{position:relative;z-index:1;transform:perspective(700px) rotateY(var(--rx,0deg)) rotateX(var(--ry,0deg));transition:transform .2s}
.chip,.wheel{z-index:2}
.peek{position:absolute;left:50%;top:-24%;width:62%;translate:-50% 0;cursor:pointer;z-index:0}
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

.hopper{position:fixed;right:16px;bottom:62px;width:84px;z-index:7;visibility:hidden;transform-origin:0 0;cursor:pointer}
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

@media(max-width:760px){
  .mbtn{font-size:0;gap:0;padding:7px 10px}
  .mbtn.trk{font-size:12px;padding:5px 10px}
  .hopper{width:64px;bottom:58px;right:10px}
  .buddy{width:60px}
  .wheel{width:96px}
  .nav nav{display:none}
  .hero{grid-template-columns:1fr;padding-top:110px}
  .hero-photo{width:min(78%,300px)}
  .c1{left:-6%}.c2{right:-6%}.c3{left:-2%}
  .skills{grid-template-columns:1fr}
  .s0,.s1,.s2,.s3{grid-column:auto}
  .project{grid-template-columns:1fr}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
