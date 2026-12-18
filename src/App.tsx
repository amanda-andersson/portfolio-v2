import { useLayoutEffect, useState } from 'react'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Hero from './components/Hero/Hero'
import Navigation from './components/Navigation/Navigation'
import SelectedWork from './components/SelectedWork/SelectedWork'
import { applyTheme, initialTheme } from './data/themes'
import WorkPage from './pages/WorkPage'

const isWorkPage = window.location.pathname === '/work' || window.location.pathname === '/work/'
const savedTheme = initialTheme()
applyTheme(savedTheme)

export default function App() {
  const [current, setCurrent] = useState(savedTheme)

  function selectTheme(index: number) {
    applyTheme(index)
    setCurrent(index)
  }

  useLayoutEffect(() => {
    // On cross-page navigation the browser can resolve the hash before React mounts.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Navigation />
      {isWorkPage ? <WorkPage /> : (
        <>
          <meta name="description" content="Meet Amanda Andersson, a frontend development student in Sweden. Explore her featured projects, toolkit and playful web interactions, or get in touch." />
          <main>
            <Hero current={current} onSelect={selectTheme} />
            <SelectedWork />
            <About />
            <Contact />
          </main>
          <div className="cta pad"><Footer /></div>
        </>
      )}
    </>
  )
}
