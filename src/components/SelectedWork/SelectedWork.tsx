import ProjectCard from '../ProjectCard/ProjectCard'
import { projects } from '../../data/projects'
import './SelectedWork.scss'

export default function SelectedWork() {
  return (
    <div className="rest">
      <section className="pad work" id="work">
        <div className="sec">
          <h2 className="tag">SELECTED<br />WORK</h2>
          <a className="pill ghost" href="/work">View all work →</a>
        </div>
        <div className="cards">
          {projects.filter(project => project.featured).map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  )
}
