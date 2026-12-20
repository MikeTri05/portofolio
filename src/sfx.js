const KEY = 'khaa-sound'

export const SFX_SELECTOR = '.btn, .btn-chip, .icon-btn, .pause__item, .loading__skip'

let memory = null

export function isSoundOn() {
  try {
    return globalThis.localStorage?.getItem(KEY) === 'on'
  } catch {
    return memory === true 
  }
}

export function setSoundOn(on) {
  memory = on
  try {
    globalThis.localStorage?.setItem(KEY, on ? 'on' : 'off')
  } catch {
  }
}

let ctx = null

export function playClick() {
  try {
    const Ctx = globalThis.AudioContext ?? globalThis.webkitAudioContext
    if (!Ctx) return
    ctx ??= new Ctx()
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
  }
}
