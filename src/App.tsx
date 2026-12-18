import { useEffect } from 'react'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Navigation from './components/Navigation/Navigation'
import Hero from './components/Hero/Hero'
import SelectedWork from './components/SelectedWork/SelectedWork'

export default function App() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !window.IntersectionObserver) return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const { target, intersectionRatio, isIntersecting } = entry
        const height = entry.boundingClientRect.height
        const viewport = entry.rootBounds?.height ?? window.innerHeight
        const threshold = height > viewport ? 0.15 : 0.5
        const canReachThreshold = height * threshold <= viewport

        if (!isIntersecting || (canReachThreshold && intersectionRatio < threshold)) {
          target.classList.add('reveal-pending')
          continue
        }

        observer.unobserve(target)
        target.classList.remove('reveal-pending')
        if (!target.matches(':focus-within')) target.classList.add('is-revealed')
      }
    }, { threshold: [0, 0.15, 0.5] })

    const targets = document.querySelectorAll('[data-reveal]')
    targets.forEach(target => observer.observe(target))

    function stopReveals() {
      observer.disconnect()
      targets.forEach(target => target.classList.remove('reveal-pending', 'is-revealed'))
    }

    motion.addEventListener('change', stopReveals, { once: true })
    return () => {
      motion.removeEventListener('change', stopReveals)
      stopReveals()
    }
  }, [])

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
