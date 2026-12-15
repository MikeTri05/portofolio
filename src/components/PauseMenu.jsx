import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/site.js'
import { isSoundOn, setSoundOn } from '../sfx.js'

const items = [
  { label: 'Resume', to: null },
  { label: 'Map', to: '/#top' },
  { label: 'Profile', to: '/#profile' },
  { label: 'Missions', to: '/#missions' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Loadout', to: '/#loadout' },
  { label: 'GitHub', to: '/#github' },
  { label: 'Career', to: '/#career' },
  { label: 'Contact', to: '/#contact' },
]

export default function PauseMenu({ open, onClose }) {
  const first = useRef(null)
  const panel = useRef(null)
  const [soundOn, setSoundOnState] = useState(isSoundOn)
  useEffect(() => {
    if (!open) return
    // Ingat elemen yang fokus sebelum menu dibuka (biasanya tombol ☰), kembalikan saat ditutup
    const opener = document.activeElement
    document.body.style.overflow = 'hidden'
    first.current?.focus()
    return () => {
      document.body.style.overflow = ''
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open])

  // Setelan suara bisa diubah dari tab lain: baca ulang saat menu dibuka dan saat storage berubah
  useEffect(() => {
    if (!open) return
    const sync = () => setSoundOnState(isSoundOn())
    const onStorage = (e) => {
      if (e.key === 'khaa-sound' || e.key === null) sync()
    }
    sync()
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [open])

  // Tab tetap berputar di dalam menu selama menu terbuka
  const trapFocus = (e) => {
    if (e.key !== 'Tab' || !panel.current) return
    const items = panel.current.querySelectorAll('a[href], button')
    if (!items.length) return
    const firstEl = items[0]
    const lastEl = items[items.length - 1]
    if (e.shiftKey && document.activeElement === firstEl) {
      e.preventDefault()
      lastEl.focus()
    } else if (!e.shiftKey && document.activeElement === lastEl) {
      e.preventDefault()
      firstEl.focus()
    }
  }

  // Toggle suara: tidak menutup menu. Bunyi konfirmasi datang dari listener global di App
  const soundToggle = (
    <button
      key="sound"
      className="pause__item"
      aria-pressed={soundOn}
      style={{ '--i': 1 }}
      onClick={(e) => {
        // Safari tidak memfokuskan tombol saat diklik mouse; fokuskan manual agar Tab tetap di dalam menu
        e.currentTarget.focus()
        setSoundOn(!soundOn)
        setSoundOnState(!soundOn)
      }}
    >
      Sound: {soundOn ? 'On' : 'Off'}
    </button>
  )

  if (!open) return null
  return (
    <div className="pause" role="dialog" aria-modal="true" aria-label="Pause menu" ref={panel} onKeyDown={trapFocus}>
      <img className="pause__art" src={profile.portrait} alt="" />
      <div className="pause__panel">
        <p className="pause__brand">
          {profile.alias}
          <span>.</span>
        </p>
        <p className="pause__label">PAUSED</p>
        <nav className="pause__nav">
          {items.map((it, i) =>
            it.to ? (
              <Link key={it.label} to={it.to} onClick={onClose} className="pause__item" style={{ '--i': i + 1 }}>
                {it.label}
              </Link>
            ) : (
              <button key={it.label} ref={first} onClick={onClose} className="pause__item is-first" style={{ '--i': i }}>
                {it.label}
              </button>
            )
          ).flatMap((el, i) => (i === 0 ? [el, soundToggle] : [el]))}
        </nav>
        <p className="pause__hint">ESC · CLOSE MENU</p>
      </div>
    </div>
  )
}
