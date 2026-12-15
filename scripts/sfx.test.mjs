import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { isSoundOn, setSoundOn, playClick, SFX_SELECTOR } from '../src/sfx.js'

// localStorage tiruan di atas Map, dipasang ulang sebelum tiap tes
function fakeStorage() {
  const m = new Map()
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) }
}

beforeEach(() => {
  globalThis.localStorage = fakeStorage()
  delete globalThis.AudioContext
  delete globalThis.webkitAudioContext
})

test('sound is off by default', () => {
  assert.equal(isSoundOn(), false)
})

test('sound setting is remembered', () => {
  setSoundOn(true)
  assert.equal(localStorage.getItem('khaa-sound'), 'on')
  assert.equal(isSoundOn(), true)
  setSoundOn(false)
  assert.equal(isSoundOn(), false)
})

test('unknown stored value counts as off', () => {
  localStorage.setItem('khaa-sound', 'yes')
  assert.equal(isSoundOn(), false)
})

test('storage errors are silent', () => {
  globalThis.localStorage = {
    getItem: () => { throw new Error('blocked') },
    setItem: () => { throw new Error('blocked') },
  }
  assert.equal(isSoundOn(), false)
  assert.doesNotThrow(() => setSoundOn(true))
})

test('no Web Audio means silent click', () => {
  assert.doesNotThrow(() => playClick())
})

test('click selector covers button-shaped elements only', () => {
  assert.equal(SFX_SELECTOR, '.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip')
})
