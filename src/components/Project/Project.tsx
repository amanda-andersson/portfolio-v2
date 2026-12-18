import type { ProjectData } from '../../data/projects'
import './Project.scss'

type ProjectProps = {
  project: ProjectData
  number: number
}

export default function Project({ project, number }: ProjectProps) {
  const { id, title, description, technologies, image, imageAlt, liveUrl, githubUrl } = project

  return (
    <article className="project" aria-labelledby={id}>
      <div className="project__preview" data-reveal="image">
        {image && <img src={image} alt={imageAlt ?? ''} loading="lazy" />}
      </div>
      <div className="project__info" data-reveal="text">
        <p className="project__number">{String(number).padStart(2, '0')} /</p>
        <h3 id={id}>{title}</h3>
        {project.category && <p className="project__category">{project.category}</p>}
        {description && <p className="project__description">{description}</p>}
        {technologies?.length ? <p className="project__technologies">{technologies.join(', ')}</p> : null}
        {(liveUrl || githubUrl) && (
          <div className="project__links">
            {liveUrl && <a href={liveUrl} aria-label={`Live website for ${title}`}>Live website <span aria-hidden="true">↗</span></a>}
            {githubUrl && <a href={githubUrl} aria-label={`GitHub repository for ${title}`}>GitHub <span aria-hidden="true">↗</span></a>}
          </div>
        )}
      </div>
    </article>
  )
}
