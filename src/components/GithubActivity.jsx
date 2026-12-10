import { useEffect, useState } from 'react'

const LEVEL = ['#16223A', '#0E5A55', '#169C8F', '#2EE6D0', '#FF2E7E']
const CACHE = 'khaa-github-v2'

async function load(user) {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE))
    if (cached) return cached
  } catch {
    sessionStorage.removeItem(CACHE) // cache rusak, ambil ulang
  }
  const out = { repos: null, recent: [], languages: [], total: null, activeDays: null, days: [] }
  try {
    const r = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`)
    if (r.ok) {
      const repos = (await r.json()).filter((x) => !x.fork)
      out.repos = repos.length
      out.recent = repos.slice(0, 5).map((x) => ({ name: x.name, url: x.html_url, lang: x.language, pushed: x.pushed_at }))
      const count = {}
      repos.forEach((x) => x.language && (count[x.language] = (count[x.language] || 0) + 1))
      out.languages = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 6)
    }
  } catch {
    // jaringan gagal: biarkan kosong, tampil "–"
  }
  try {
    // Kalender kontribusi publik (layanan pihak ketiga, tanpa token)
    const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)
    if (r.ok) {
      const d = await r.json()
      out.days = d.contributions || []
      out.total = d.total?.lastYear ?? out.days.reduce((s, x) => s + x.count, 0)
      out.activeDays = out.days.filter((x) => x.count > 0).length
    }
  } catch {
    // jaringan gagal: biarkan kosong, tampil "–"
  }
  // Simpan ke cache hanya kalau kedua sumber berhasil, supaya kegagalan sesaat tidak menempel sepanjang sesi
  if (out.repos != null && out.total != null) sessionStorage.setItem(CACHE, JSON.stringify(out))
  return out
}

// Ambil hari terakhir sehingga hari pertama jatuh di hari Minggu (baris atas grid),
// jadi setiap baris kalender cocok dengan hari dalam minggu: 52 minggu penuh + minggu berjalan.
function alignDays(days) {
  if (!days.length) return days
  const dow = (d) => new Date(`${d.date}T00:00:00Z`).getUTCDay()
  const recent = days.slice(-(365 + dow(days[days.length - 1])))
  // Data kurang dari setahun: isi sel kosong di depan sampai hari Minggu
  const pad = Array.from({ length: dow(recent[0]) }, () => ({ level: 0 }))
  return [...pad, ...recent]
}

const fmt = (n) => (n == null ? '–' : n.toLocaleString('en-US'))

export default function GithubActivity({ user }) {
  const [data, setData] = useState(null)
  useEffect(() => {
    let alive = true
    load(user).then((d) => alive && setData(d))
    return () => (alive = false)
  }, [user])

  const days = data?.days?.length ? alignDays(data.days) : Array.from({ length: 371 }, () => ({ level: 0 }))
  const failed = data && data.repos == null && data.total == null

  return (
    <div className="gh">
      <div className="gh__stats">
        <div className="gh__stat tint-aqua">
          <strong>{fmt(data?.total)}</strong>
          <span>Contributions this year</span>
        </div>
        <div className="gh__stat tint-orange">
          <strong>{fmt(data?.activeDays)}</strong>
          <span>Active days</span>
        </div>
        <div className="gh__stat tint-sun">
          <strong>{fmt(data?.repos)}</strong>
          <span>Public repos</span>
        </div>
      </div>

      <div className="gh__calendar" role="img" aria-label={`GitHub contribution calendar: ${fmt(data?.total)} contributions in the last year`}>
        {days.map((d, i) => (
          <span key={i} style={{ background: LEVEL[d.level ?? 0] }} title={d.date ? `${d.count} contributions · ${d.date}` : undefined} />
        ))}
      </div>

      <div className="gh__foot">
        <span>{!data ? 'Loading data from GitHub…' : failed ? "Couldn't load GitHub data. Try reloading the page." : 'Live data from GitHub'}</span>
        <a className="btn-chip btn-chip--outline" href={`https://github.com/${user}`} target="_blank" rel="noreferrer">
          github.com/{user} ↗
        </a>
      </div>

      <div className="gh__lists">
        <div>
          <p className="gh__head" style={{ color: 'var(--aqua)' }}>Top languages</p>
          {data?.languages?.length ? (
            <ul className="gh__langs">
              {data.languages.map(([lang, n]) => (
                <li key={lang}>
                  <span>{lang}</span>
                  <span className="gh__langbar"><i style={{ width: `${(n / data.languages[0][1]) * 100}%` }} /></span>
                  <span>{n} {n === 1 ? 'repo' : 'repos'}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">–</p>
          )}
        </div>
        <div>
          <p className="gh__head" style={{ color: 'var(--pink)' }}>Recently updated</p>
          {data?.recent?.length ? (
            <ul className="gh__recent">
              {data.recent.map((r) => (
                <li key={r.name}>
                  <a href={r.url} target="_blank" rel="noreferrer">{r.name}</a>
                  <span>{r.lang || '—'} · {new Date(r.pushed).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">–</p>
          )}
        </div>
      </div>
    </div>
  )
}
