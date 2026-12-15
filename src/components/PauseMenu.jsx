import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/site.js'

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
              <Link key={it.label} to={it.to} onClick={onClose} className="pause__item" style={{ '--i': i }}>
                {it.label}
              </Link>
            ) : (
              <button key={it.label} ref={first} onClick={onClose} className="pause__item is-first" style={{ '--i': i }}>
                {it.label}
              </button>
            )
          )}
        </nav>
        <p className="pause__hint">ESC · CLOSE MENU</p>
      </div>
    </div>
  )
}
