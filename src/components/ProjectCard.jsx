import { Link } from 'react-router-dom'

export function LiveButton({ project, big = false }) {
  if (!project.live && project.status === 'Completed') return null
  if (!project.live)
    return <span className={`btn-chip btn-chip--soon${big ? ' btn-chip--big' : ''}`}>Soon</span>
  return (
    <a className={`btn-chip btn-chip--live${big ? ' btn-chip--big' : ''}`} href={project.live} target="_blank" rel="noreferrer">
      Live ↗
    </a>
  )
}

export default function ProjectCard({ project }) {
  return (
    <article className={`side-card tint-${project.color}`}>
      {project.cover && <img className="side-card__cover" src={project.cover} alt="" loading="lazy" />}
      <span className="side-card__tag">
        {project.type} mission · {project.status}
      </span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <p className="side-card__tech">{project.tech.join(' · ')}</p>
      <div className="side-card__actions">
        <LiveButton project={project} />
        <Link className="btn-chip btn-chip--outline" to={`/missions/${project.slug}`}>
          Details
        </Link>
      </div>
    </article>
  )
}
