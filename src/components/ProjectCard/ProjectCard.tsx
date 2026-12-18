import type { Project } from '../../data/projects'
import './ProjectCard.scss'

type Props = {
  project: Project
  heading?: 'h2' | 'h3'
}

export default function ProjectCard({ project, heading: Heading = 'h3' }: Props) {
  return (
    <article className="card">
      <div className="tile">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </div>
      <div className="meta">
        <Heading>{project.title}</Heading>
        <div className="project-actions">
          <a className="project-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            aria-label={`Live demo: ${project.title}`}>
            <span className="pill">Live demo</span>
          </a>
          <a className="pill ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            aria-label={`GitHub repository for ${project.title}`}>GitHub</a>
        </div>
      </div>
      <div className="k">{project.category}</div>
      <p>{project.description}</p>
    </article>
  )
}
