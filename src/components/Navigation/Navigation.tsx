import './Navigation.scss'

export default function Navigation() {
  return (
    <nav aria-label="Main">
      <ul className="navigation">
        <li><a href="#home">Home</a></li>
        <li><a href="#work">Work</a></li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}
