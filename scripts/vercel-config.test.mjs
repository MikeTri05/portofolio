import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))

test('vercel.json serves clean URLs and redirects trailing slashes', () => {
  assert.equal(config.cleanUrls, true)
  // Tanpa ini, /missions/dompetku/ mendapat status 404 dan pratinjau link halaman depan.
  assert.equal(config.trailingSlash, false)
})
