import { useReveal } from '../hooks.js'

export default function SectionTitle({ children, sub }) {
  const ref = useReveal()
  return (
    <div className="section-title" ref={ref}>
      <span className="section-title__flash" aria-hidden="true">NEW LOCATION</span>
      <h2>{children}</h2>
      {sub && <p>{sub}</p>}
    </div>
  )
}
