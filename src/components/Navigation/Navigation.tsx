import './Navigation.scss'

export default function Navigation() {
  return (
    <nav aria-label="Main">
      <ul className="navigation">
        <li><a href="#home">Home</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}
