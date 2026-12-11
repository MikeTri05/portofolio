import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import Header from '../components/Header.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard, { LiveButton } from '../components/ProjectCard.jsx'
import { projects, findProject } from '../data/projects.js'
import { profile } from '../data/site.js'
import NotFound from './NotFound.jsx'

export default function ProjectDetail({ onMenu }) {
  const { slug } = useParams()
  const p = findProject(slug)

  useEffect(() => {
    if (p) document.title = `${p.title} | ${profile.alias}`
    return () => (document.title = `${profile.alias} | ${profile.name}`)
  }, [p])

  if (!p) return <NotFound onMenu={onMenu} />

  const others = projects.filter((x) => x.slug !== p.slug)
  const idx = projects.indexOf(p)
  const next = projects[(idx + 1) % projects.length]

  return (
    <>
      <Header onMenu={onMenu}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Map</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#missions">Missions</Link>
          <span aria-hidden="true">/</span>
          <span className="crumbs__here">{p.title}</span>
        </nav>
      </Header>

      <section className="container detail-hero">
        <div>
          <span className="tag tag--pink">{p.type} mission · {p.status}</span>
          <h1 className="detail-hero__title">{p.title}</h1>
          {p.fullName && <p className="detail-hero__full">{p.fullName}</p>}
          <p className="detail-hero__summary">{p.summary}</p>
          <div className="btn-row">
            <LiveButton project={p} big />
            {p.repo && (
              <a className="btn btn--ghost" href={p.repo} target="_blank" rel="noreferrer">Code on GitHub</a>
            )}
            <Link className="btn btn--ghost" to="/#missions">← All missions</Link>
          </div>
        </div>
        {p.coverStack?.length > 0 ? (
          <div className="detail-hero__media detail-hero__media--stack">
            {p.coverStack.map((src, i) => (
              <img key={src} src={src} alt={`Screenshot of ${p.title}, part ${i + 1}`} />
            ))}
          </div>
        ) : (
          <div className="detail-hero__media">
            {p.cover ? <img src={p.cover} alt={`Screenshot of ${p.title}`} /> : <span>Screenshot coming soon</span>}
          </div>
        )}
      </section>

      <section className="container">
        <dl className="facts">
          <div className="line-pink"><dt>Client</dt><dd>{p.client}</dd></div>
          <div className="line-aqua"><dt>Role</dt><dd>{p.role}</dd></div>
          <div className="line-orange"><dt>Started</dt><dd>{p.started}</dd></div>
          <div className="line-sun"><dt>Gear</dt><dd>{p.tech.join(' · ')}</dd></div>
        </dl>
      </section>

      <section className="container story">
        <div className="story__row">
          <div className="story__label"><span>01</span><h2>Briefing</h2></div>
          <p className="story__text">{p.briefing}</p>
        </div>
        <div className="story__row">
          <div className="story__label"><span>02</span><h2>Objectives</h2></div>
          <ul className="objectives">
            {p.objectives.map((o) => (
              <li key={o.title}><strong>{o.title}</strong>{o.text}</li>
            ))}
          </ul>
        </div>
        {p.gallery.length > 0 && (
          <div className="story__row">
            <div className="story__label"><span>03</span><h2>Gallery</h2></div>
            <div className={p.galleryWide ? "gallery gallery--wide" : "gallery"}>
              {p.gallery.map((src, i) => (
                <img key={src} src={src} alt={`${p.title}, screen ${i + 1}`} loading="lazy" />
              ))}
            </div>
          </div>
        )}
        <div className="story__row">
          <div className="story__label"><span>{p.gallery.length > 0 ? '04' : '03'}</span><h2>Outcome</h2></div>
          <p className="story__text">{p.result}</p>
        </div>
      </section>

      <section className="container">
        <div className="done-banner">
          <p>Mission complete</p>
          {p.live && (
            <a className="btn btn--dark" href={p.live} target="_blank" rel="noreferrer">Try it live ↗</a>
          )}
        </div>
      </section>

      <section className="container block" aria-label="More missions">
        <div className="more-head">
          <SectionTitle>More missions</SectionTitle>
          <Link to="/#missions" className="link-aqua">See all missions →</Link>
        </div>
        <div className="side-grid side-grid--three">
          {others.slice(0, 3).map((x) => (
            <ProjectCard key={x.slug} project={x} />
          ))}
        </div>
        <Link className="next-mission" to={`/missions/${next.slug}`}>
          <span>
            <small>Next mission</small>
            <strong>{next.title}</strong>
          </span>
          <span aria-hidden="true" className="next-mission__arrow">→</span>
        </Link>
      </section>

      <footer className="footer">KHAA WORKS · MEDAN · {new Date().getFullYear()}</footer>
    </>
  )
}
