// Efek suara klik tombol. Mati secara default; dinyalakan lewat pause menu.
// Tidak menyentuh window/localStorage/AudioContext saat modul dimuat, supaya prerender aman.

const KEY = 'khaa-sound'

export const SFX_SELECTOR = '.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip'

// Cadangan di memori bila storage diblokir, supaya setelan tetap berlaku selama kunjungan
let memory = null

export function isSoundOn() {
  try {
    return globalThis.localStorage?.getItem(KEY) === 'on'
  } catch {
    return memory === true // storage diblokir (mis. mode privat)
  }
}

export function setSoundOn(on) {
  memory = on
  try {
    globalThis.localStorage?.setItem(KEY, on ? 'on' : 'off')
  } catch {
    // storage diblokir: setelan hanya bertahan di memori
  }
}

let ctx = null

// Bunyi "tik" lembut: gelombang sinus, nada naik sedikit, masuk dan keluar perlahan tanpa letupan
export function playClick() {
  try {
    const Ctx = globalThis.AudioContext ?? globalThis.webkitAudioContext
    if (!Ctx) return
    ctx ??= new Ctx()
    // resume() mengembalikan promise; tangkap penolakannya (iOS juga bisa berstatus 'interrupted')
    if (ctx.state !== 'running') ctx.resume().catch(() => {})
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(520, t)
    osc.frequency.exponentialRampToValueAtTime(680, t + 0.05)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.04, t + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.1)
  } catch {
    // audio tidak tersedia atau diblokir: diam saja
  }
}
