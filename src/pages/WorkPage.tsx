import Footer from '../components/Footer/Footer'
import ProjectCard from '../components/ProjectCard/ProjectCard'
import { projects } from '../data/projects'
import './WorkPage.scss'

export default function WorkPage() {
  return (
    <div className="rest pad work-page" id="top">
      <title>All work — Amanda</title>
      <meta name="description" content="Explore Amanda Andersson’s frontend projects, Korka Upp, Scare Me, Previously On..., The Real Relics and Saldo. Visit the live demos and browse the source code on GitHub." />
      <main>
        <div className="sec">
          <h1 className="tag">ALL<br />WORK</h1>
        </div>
        <div className="cards">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} heading="h2" />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
