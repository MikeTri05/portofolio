// Efek suara klik tombol. Mati secara default; dinyalakan lewat pause menu.
// Tidak menyentuh window/localStorage/AudioContext saat modul dimuat, supaya prerender aman.

const KEY = 'khaa-sound'

export const SFX_SELECTOR = '.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip'

export function isSoundOn() {
  try {
    return globalThis.localStorage?.getItem(KEY) === 'on'
  } catch {
    return false // storage diblokir (mis. mode privat), anggap mati
  }
}

export function setSoundOn(on) {
  try {
    globalThis.localStorage?.setItem(KEY, on ? 'on' : 'off')
  } catch {
    // storage diblokir: setelan tidak tersimpan, tidak apa-apa
  }
}

let ctx = null

// Bunyi "tik" pendek: nada naik singkat dengan volume pelan
export function playClick() {
  try {
    const Ctx = globalThis.AudioContext ?? globalThis.webkitAudioContext
    if (!Ctx) return
    ctx ??= new Ctx()
    if (ctx.state === 'suspended') ctx.resume()
    const t = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'square'
    osc.frequency.setValueAtTime(660, t)
    osc.frequency.exponentialRampToValueAtTime(990, t + 0.04)
    gain.gain.setValueAtTime(0.05, t)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.07)
  } catch {
    // audio tidak tersedia atau diblokir: diam saja
  }
}
