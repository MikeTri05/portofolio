import { useEffect, useMemo, useRef } from 'react'
import Header from '../components/Header.jsx'
import Minimap from '../components/Minimap.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import GithubActivity from '../components/GithubActivity.jsx'
import { profile, profileSheet, certificates, skills, tools, timeline, contacts } from '../data/site.js'
import { projects } from '../data/projects.js'
import { toolIcons } from '../data/toolIcons.js'
import { useActiveSection, prefersReducedMotion } from '../hooks.js'

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'profile', label: 'Profile' },
  { id: 'missions', label: 'Missions' },
  { id: 'skills', label: 'Skills' },
  { id: 'loadout', label: 'Loadout' },
  { id: 'github', label: 'GitHub' },
  { id: 'career', label: 'Career' },
  { id: 'contact', label: 'Contact' },
]
const TOOL_COLOR = { Mobile: 'aqua', Backend: 'orange', Web: 'sun', AI: 'lilac', Workflow: 'pink' }

export default function Home({ onMenu }) {
  const ids = useMemo(() => SECTIONS.map((s) => s.id), [])
  const active = useActiveSection(ids)
  const heroArt = useRef(null)

  // Parallax ringan pada ilustrasi hero mengikuti mouse
  useEffect(() => {
    if (prefersReducedMotion()) return
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -18
      const y = (e.clientY / window.innerHeight - 0.5) * -12
      if (heroArt.current) heroArt.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.06)`
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <>
      <section id="top" className="hero">
        <img ref={heroArt} className="hero__art" src={profile.portrait} alt={`Illustration of ${profile.name} (${profile.alias})`} />
        <div className="hero__shade" />
        <Header onMenu={onMenu} active={active} overlay />
        <div className="container hero__content">
          <p className="eyebrow">Main character · {profile.city}</p>
          <h1 className="hero__title">{profile.alias}</h1>
          <p className="name-chip">{profile.name}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__intro">{profile.intro}</p>
          <div className="btn-row">
            <a className="btn btn--pink" href="#missions">Start mission</a>
            <a className="btn btn--ghost" href="#contact">Contact</a>
          </div>
        </div>
        <div className="container hero__tip">
          <span>TIP</span>
          <p>Press Esc for the menu, or use the map in the bottom-right corner.</p>
        </div>
      </section>

      <section id="profile" className="container block">
        <SectionTitle sub="Character sheet">Profile</SectionTitle>
        <div className="sheet">
          <div className="sheet__panel line-pink">
            <h3>Bio</h3>
            <p className="sheet__name">{profile.name}</p>
            <p>{profileSheet.origin}</p>
            <p>{profileSheet.headline}</p>
            <h4>Languages</h4>
            <ul className="sheet__list">
              {profileSheet.languages.map((l) => (
                <li key={l.name}><strong>{l.name}</strong> <span>{l.level}</span></li>
              ))}
            </ul>
          </div>
          <div className="sheet__panel line-aqua">
            <h3>Education</h3>
            <ol className="sheet__edu">
              {profileSheet.education.map((e) => (
                <li key={e.school}>
                  <p className="sheet__meta">{e.period}</p>
                  <strong>{e.school}</strong>
                  <p>{e.degree}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="sheet__panel sheet__wide line-sun">
            <h3>Achievements</h3>
            <ul className="sheet__certs">
              {certificates.shown.map((c) => (
                <li key={c.name}><strong>{c.name}</strong><span>{c.issuer}</span></li>
              ))}
            </ul>
            <p className="sheet__more">
              + {certificates.moreText}{' '}
              <a className="link-aqua" href={certificates.allHref} target="_blank" rel="noreferrer">See all on LinkedIn ↗</a>
            </p>
          </div>
          <p className="sheet__off sheet__wide">Off-duty: {profileSheet.hobbies.join(' · ')}</p>
        </div>
      </section>

      <section id="missions" className="scene">
        <img className="scene__bg" src="/img/bg-misi.webp" alt="" loading="lazy" />
        <div className="scene__shade" />
        <div className="container scene__inner">
          <SectionTitle sub={`${projects.length} projects`}>Missions</SectionTitle>

          <div className="side-grid side-grid--three">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="container block">
        <SectionTitle sub="What I do">Skills</SectionTitle>
        <div className="skills">
          {skills.map((s) => (
            <div key={s.title} className={`skill tint-${s.color}`}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="loadout" className="container block">
        <SectionTitle sub="Tools I use">Loadout</SectionTitle>
        <ul className="tools">
          {tools.map((t) => (
            <li key={t.name} className={`tool line-${TOOL_COLOR[t.group] ?? 'aqua'}`}>
              <span>{t.group}</span>
              <strong>
                {toolIcons[t.name] && (
                  <svg className="tool__icon" viewBox={toolIcons[t.name].viewBox} aria-hidden="true">
                    <path d={toolIcons[t.name].d} />
                  </svg>
                )}
                {t.name}
              </strong>
            </li>
          ))}
        </ul>
      </section>

      <section id="github" className="container block">
        <SectionTitle sub={`Live from github.com/${profile.github}`}>GitHub activity</SectionTitle>
        <GithubActivity user={profile.github} />
      </section>

      <section id="career" className="scene">
        <img className="scene__bg" src="/img/bg-riwayat.webp" alt="" loading="lazy" />
        <div className="scene__shade" />
        <div className="container scene__inner">
          <SectionTitle sub="Chapter by chapter">Career</SectionTitle>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.role} className={`line-${t.color}`}>
                <p className="timeline__meta">{t.chapter} · {t.period}</p>
                <h3>{t.role}</h3>
                <p>{t.place}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="scene">
        <img className="scene__bg" src="/img/bg-telepon.webp" alt="" loading="lazy" />
        <div className="scene__shade" />
        <div className="container scene__inner contact">
          <div>
            <SectionTitle>Got a mission for {profile.alias}?</SectionTitle>
            <p className="contact__lead">Open to jobs, internships and collaborations. Reach me on the phone.</p>
          </div>
          <div className="phone">
            <p className="phone__title">Contacts</p>
            {contacts.map((c) => (
              <a key={c.label} className={`phone__app tint-${c.color}`} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <strong>{c.label}</strong>
                <span>{c.value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">KHAA WORKS · MEDAN · {new Date().getFullYear()}</footer>
      <Minimap sections={SECTIONS} active={active} />
    </>
  )
}
