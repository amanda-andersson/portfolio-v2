import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Navigation from './components/Navigation/Navigation'
import Hero from './components/Hero/Hero'
import SelectedWork from './components/SelectedWork/SelectedWork'

export default function App() {
  return (
    <>
      <header id="top">
        <Navigation />
      </header>
      <main>
        <Hero />
        <SelectedWork />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
