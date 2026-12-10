import { useEffect, useMemo, useState } from 'react'
import { loadingTips, profile } from '../data/site.js'
import { prefersReducedMotion } from '../hooks.js'

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const tip = useMemo(() => loadingTips[Math.floor(Math.random() * loadingTips.length)], [])

  useEffect(() => {
    const duration = prefersReducedMotion() ? 300 : 1800
    const start = performance.now()
    let raf
    let timer
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration)
      setProgress(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setLeaving(true)
        timer = setTimeout(onDone, 450)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [onDone])

  return (
    <div className={`loading${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite">
      <img className="loading__art" src={profile.portrait} alt="" />
      <div className="loading__shade" />
      <div className="loading__panel">
        <p className="loading__brand">
          {profile.alias}
          <span>.</span>
        </p>
        <div className="loading__tip">
          <span>TIP</span>
          <p>{tip}</p>
        </div>
        <div className="loading__bar" aria-label={`Loading ${progress} percent`}>
          <div style={{ width: `${progress}%` }} />
        </div>
        <button className="loading__skip" onClick={onDone}>
          Skip
        </button>
      </div>
    </div>
  )
}
