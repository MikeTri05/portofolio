import { test } from 'node:test'
import assert from 'node:assert/strict'
import { playClick } from '../src/sfx.js'

// File terpisah: AudioContext disimpan di level modul, jadi tes ini butuh modul yang masih bersih

test('playClick reuses one AudioContext across clicks', () => {
  let created = 0
  let started = 0
  const node = () => ({
    connect: (n) => n,
    start: () => { started++ },
    stop() {},
    frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
    gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
  })
  globalThis.AudioContext = class {
    state = 'running'
    currentTime = 0
    destination = {}
    constructor() { created++ }
    createOscillator() { return node() }
    createGain() { return node() }
  }
  playClick()
  playClick()
  assert.equal(created, 1)
  assert.equal(started, 2)
})
