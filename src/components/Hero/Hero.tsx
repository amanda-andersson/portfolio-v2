import HeroPortrait from '../HeroPortrait/HeroPortrait'
import ThemeSelector from '../ThemeSelector/ThemeSelector'
import './Hero.scss'

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="role">
      <p className="hero__name">Amanda</p>
      <div className="hero__content">
        <p className="hero__greeting">Hey, nice to meet you.</p>
        <h1 id="role">Frontend<br />Developer.</h1>
        <p>Based in Sweden.<br />Building for the web.</p>
        <p className="hero__explore"><a href="#work">Explore my work <span aria-hidden="true">↓</span></a></p>
      </div>
      <div className="hero__aside">
        <ThemeSelector />
        <HeroPortrait />
      </div>
    </section>
  )
}
