// Dijalankan setelah `vite build` (lihat script "build" di package.json).
// Membuat halaman HTML per proyek dengan meta pratinjau sendiri, 404.html,
// sitemap.xml dan robots.txt. Isi halaman tetap dirender oleh React di browser.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { projects } from '../src/data/projects.js'
import { SITE, projectMeta, applyMeta, addNoindex, buildSitemap, ROBOTS_TXT } from './seo.mjs'

const dist = new URL('../dist/', import.meta.url)
const write = (path, content) => {
  writeFileSync(new URL(path, dist), content)
  console.log(`prerender: dist/${path}`)
}

const template = readFileSync(new URL('index.html', dist), 'utf8')

mkdirSync(new URL('missions/', dist), { recursive: true })
for (const p of projects) write(`missions/${p.slug}.html`, applyMeta(template, projectMeta(p)))

write('404.html', addNoindex(template))
write('sitemap.xml', buildSitemap([`${SITE}/`, ...projects.map((p) => projectMeta(p).url)]))
write('robots.txt', ROBOTS_TXT)
