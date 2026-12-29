// Fungsi murni untuk meta pratinjau link, sitemap, dan robots.
// Dipakai oleh scripts/prerender.mjs setelah `vite build`.

export const SITE = 'https://me.khaaworks.com'

export const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function projectMeta(p) {
  return {
    title: `${p.title} | Khaa`,
    description: p.fullName ? `${p.title} (${p.fullName}): ${p.summary}` : p.summary,
    url: `${SITE}/missions/${p.slug}`,
  }
}

// Setiap pola harus cocok tepat satu kali di template, kalau tidak build gagal
// supaya tidak ada halaman yang terkirim dengan meta halaman depan.
const TAGS = [
  ['title', /<title>[^<]*<\/title>/g, (m) => `<title>${m.title}</title>`],
  ['description', /<meta name="description" content="[^"]*" \/>/g, (m) => `<meta name="description" content="${m.description}" />`],
  ['og:title', /<meta property="og:title" content="[^"]*" \/>/g, (m) => `<meta property="og:title" content="${m.title}" />`],
  ['og:description', /<meta property="og:description" content="[^"]*" \/>/g, (m) => `<meta property="og:description" content="${m.description}" />`],
  ['og:url', /<meta property="og:url" content="[^"]*" \/>/g, (m) => `<meta property="og:url" content="${m.url}" />`],
  ['canonical', /<link rel="canonical" href="[^"]*" \/>/g, (m) => `<link rel="canonical" href="${m.url}" />`],
]

export function applyMeta(html, meta) {
  const safe = { title: escapeHtml(meta.title), description: escapeHtml(meta.description), url: escapeHtml(meta.url) }
  let out = html
  for (const [name, re, make] of TAGS) {
    const found = out.match(re)?.length ?? 0
    if (found !== 1) throw new Error(`Tag ${name} ditemukan ${found} kali di template, seharusnya 1`)
    out = out.replace(re, () => make(safe))
  }
  return out
}

export const addNoindex = (html) => html.replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')

export const buildSitemap = (urls) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${escapeHtml(u)}</loc></url>`)
    .join('\n')}\n</urlset>\n`

export const ROBOTS_TXT = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
