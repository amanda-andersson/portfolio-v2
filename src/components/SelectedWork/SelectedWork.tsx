import { projects } from '../../data/projects'
import Project from '../Project/Project'
import './SelectedWork.scss'

export default function SelectedWork() {
  return (
    <section className="selected-work" id="work" aria-labelledby="work-title">
      <h2 data-reveal="heading" id="work-title">Selected work.</h2>
      {projects.map((project, index) => (
        <Project key={project.id} project={project} number={index + 1} />
      ))}
    </section>
  )
}
