import { test } from 'node:test'
import assert from 'node:assert/strict'
import { SITE, escapeHtml, projectMeta, applyMeta, addNoindex, buildSitemap, ROBOTS_TXT } from './seo.mjs'

const TEMPLATE = `<head>
    <title>Old</title>
    <meta name="description" content="old" />
    <meta property="og:title" content="old" />
    <meta property="og:description" content="old" />
    <meta property="og:url" content="https://me.khaaworks.com/" />
    <link rel="canonical" href="https://me.khaaworks.com/" />
  </head>`

test('SITE is the production origin', () => {
  assert.equal(SITE, 'https://me.khaaworks.com')
})

test('escapeHtml escapes &, <, > and "', () => {
  assert.equal(escapeHtml('a & "b" <c>'), 'a &amp; &quot;b&quot; &lt;c&gt;')
})

test('projectMeta uses fullName when present', () => {
  assert.deepEqual(
    projectMeta({ slug: 'reliable-emergency-donor', title: 'RED', fullName: 'Reliable Emergency Donor', summary: 'X.' }),
    {
      title: 'RED | Khaa',
      description: 'RED (Reliable Emergency Donor): X.',
      url: 'https://me.khaaworks.com/missions/reliable-emergency-donor',
    },
  )
})

test('projectMeta without fullName is just the summary', () => {
  const m = projectMeta({ slug: 'dompetku', title: 'DompetKu', summary: 'Y.' })
  assert.equal(m.description, 'Y.')
  assert.doesNotMatch(m.description, /undefined|\(\)/)
})

test('applyMeta replaces all six tags with escaped values', () => {
  const out = applyMeta(TEMPLATE, { title: 'T "q"', description: 'D & E', url: 'https://me.khaaworks.com/missions/x' })
  assert.match(out, /<title>T &quot;q&quot;<\/title>/)
  assert.match(out, /og:title" content="T &quot;q&quot;"/)
  assert.equal(out.split('content="D &amp; E"').length - 1, 2)
  assert.match(out, /og:url" content="https:\/\/me\.khaaworks\.com\/missions\/x"/)
  assert.match(out, /rel="canonical" href="https:\/\/me\.khaaworks\.com\/missions\/x"/)
  assert.doesNotMatch(out, /old/)
})

test('applyMeta throws when a tag is missing', () => {
  assert.throws(() => applyMeta('<head></head>', { title: 'a', description: 'b', url: 'c' }), /og:title|title/)
})

test('addNoindex inserts robots noindex before </head>', () => {
  assert.match(addNoindex('<head></head>'), /name="robots" content="noindex"[^>]*>\s*<\/head>/)
})

test('buildSitemap lists urls', () => {
  const xml = buildSitemap(['https://me.khaaworks.com/'])
  assert.ok(xml.startsWith('<?xml'))
  assert.match(xml, /<loc>https:\/\/me\.khaaworks\.com\/<\/loc>/)
})

test('ROBOTS_TXT points at the sitemap', () => {
  assert.match(ROBOTS_TXT, /Sitemap: https:\/\/me\.khaaworks\.com\/sitemap\.xml/)
})
