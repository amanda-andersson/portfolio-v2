import About from './components/About/About'
import Navigation from './components/Navigation/Navigation'
import Hero from './components/Hero/Hero'
import SelectedWork from './components/SelectedWork/SelectedWork'

export default function App() {
  return (
    <>
      <header>
        <Navigation />
      </header>
      <main>
        <Hero />
        <SelectedWork />
        <About />
      </main>
    </>
  )
}
