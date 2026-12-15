import { Link } from 'react-router-dom'
import { profile } from '../data/site.js'

const links = [
  ['profile', 'Profile'],
  ['missions', 'Missions'],
  ['skills', 'Skills'],
  ['loadout', 'Loadout'],
  ['github', 'GitHub'],
  ['career', 'Career'],
  ['contact', 'Contact'],
]

export default function Header({ onMenu, active, overlay = false, children }) {
  return (
    <header className={`header${overlay ? ' header--overlay' : ''}`}>
      <div className="container header__row">
        <Link to="/" className="logo">
          {profile.alias}
          <span>.</span>
        </Link>
        {children ?? (
          <nav className="header__nav" aria-label="Main menu">
            {links.map(([id, label]) => (
              <Link key={id} to={`/#${id}`} className={active === id ? 'is-active' : ''}>
                {label}
              </Link>
            ))}
          </nav>
        )}
        <button className="icon-btn" onClick={onMenu} aria-label="Open pause menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}
