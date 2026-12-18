import AboutDetective from './AboutDetective'
import './About.scss'

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <h2 data-reveal="heading" id="about-title">About me.</h2>
      <div className="about__intro" data-reveal="group">
        <p className="about__label">THE PERSON BEHIND THE CODE /</p>
        <p className="about__statement">A developer with an eye <span>for the little details.</span></p>
        <AboutDetective />
      </div>
      <div className="about__columns">
        <section data-reveal="group">
          <h3 className="about__label">01 / BACKGROUND</h3>
          <p>I'm Amanda, based in Sweden and currently studying to become a frontend developer at Medieinstitutet.</p>
        </section>
        <section data-reveal="group">
          <h3 className="about__label">02 / INTERESTS</h3>
          <p>I enjoy combining code and design to create playful, thoughtful and intuitive web experiences.</p>
        </section>
        <section data-reveal="group">
          <h3 className="about__label">03 / TOOLKIT</h3>
          <p>React, TypeScript, JavaScript, Next.js, HTML, CSS, SCSS, Git and Figma.</p>
        </section>
      </div>
    </section>
  )
}
