const COLORS = ['#FFE9C7', '#FF2E7E', '#2EE6D0', '#FF8A2B', '#B9A6FF', '#2EE6D0', '#FFD35A', '#FF2E7E']

export default function Minimap({ sections, active }) {
  const n = sections.length
  const pts = sections.map((s, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    return { ...s, x: 75 + Math.cos(a) * 46, y: 75 + Math.sin(a) * 46, color: COLORS[i % COLORS.length] }
  })
  const idx = Math.max(0, sections.findIndex((s) => s.id === active))
  const angle = (idx / n) * 360

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className={`minimap${active === sections[0].id ? ' at-top' : ''}`} aria-label="Page map">
      <svg viewBox="0 0 150 150" aria-hidden="true">
        <circle cx="75" cy="75" r="70" fill="rgba(11,15,26,.85)" stroke="#FFE9C7" strokeWidth="4" />
        <path d="M18 92h114M75 12v126M32 38l86 76" stroke="#2A3A5C" strokeWidth="6" />
        <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: '75px 75px', transition: 'transform .5s' }}>
          <path d="M75 48l10 22-10-6-10 6z" fill="#FFE9C7" />
        </g>
      </svg>
      {pts.map((p) => (
        <button
          key={p.id}
          className={`minimap__dot${p.id === active ? ' is-active' : ''}`}
          style={{ left: `${(p.x / 150) * 100}%`, top: `${(p.y / 150) * 100}%`, background: p.color }}
          onClick={() => go(p.id)}
          aria-label={`Jump to ${p.label}`}
          title={p.label}
        />
      ))}
      <span className="minimap__label">{pts[idx]?.label}</span>
    </nav>
  )
}
