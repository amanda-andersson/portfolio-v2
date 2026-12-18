import SlotMachine from '../SlotMachine/SlotMachine'
import './About.scss'

const toolkit = ['React', 'TypeScript', 'JavaScript', 'Next.js', 'HTML', 'CSS', 'SCSS', 'Git', 'Figma']

export default function About() {
  return (
    <section className="about pad" id="about">
      <h2 className="lbl">About</h2>
      <p className="intro">I'm Amanda, currently studying frontend development at Medieinstitutet. I enjoy combining <em>code, design</em> and playful interactions.</p>
      <div className="tk">
        <h3>What's in my toolkit</h3>
        <ul>
          {toolkit.map(tool => <li key={tool}><span>{tool}</span></li>)}
        </ul>
      </div>
      <SlotMachine />
    </section>
  )
}
