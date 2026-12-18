import { useEffect, useRef, useState } from 'react'
import { themes } from '../../data/themes'
import RotaryDial from '../RotaryDial/RotaryDial'
import { reducedMotion } from '../../reducedMotion'
import './Hero.scss'

type Props = {
  current: number
  onSelect: (index: number) => void
}

export default function Hero({ current, onSelect }: Props) {
  const [used, setUsed] = useState(false)
  const first = useRef<HTMLSpanElement>(null)
  const second = useRef<HTMLSpanElement>(null)
  const figure = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function follow(event: PointerEvent) {
      if (reducedMotion.matches || event.pointerType !== 'mouse') return
      const x = event.clientX / window.innerWidth - 0.5
      first.current!.style.transform = 'translateX(' + x * -22 + 'px)'
      second.current!.style.transform = 'translateX(' + x * 22 + 'px)'
      figure.current!.style.transform = 'translateX(var(--figure-offset, -50%)) rotate(' + x * 3 + 'deg)'
    }
    window.addEventListener('pointermove', follow)
    return () => window.removeEventListener('pointermove', follow)
  }, [])

  function select(index: number) {
    onSelect(index)
    if (reducedMotion.matches) return
    const element = figure.current!
    element.classList.remove('hop')
    void element.offsetWidth
    element.classList.add('hop')
  }

  return (
    <section className={used ? 'hero used' : 'hero'} id="top">
      <div className="stars" id="stars" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} style={{
            left: (i * 61 + 7) % 97 + '%',
            top: (i * 37 + 13) % 55 + 6 + '%',
            animationDelay: i * 0.4 + 's',
          }}>{i % 3 ? '+' : '·'}</i>
        ))}
      </div>
      <h1 className="words" aria-label="Frontend Developer">
        <span className="w w1" id="wa" ref={first}>Frontend</span>
        <span className="sp" />
        <span className="w w2" id="wb" ref={second}>Developer</span>
      </h1>
      <div className="lede">
        <p>Hi, I'm Amanda. I like clean code, creative design and websites that are a little less ordinary.</p>
        <a className="pill" href="#work">See selected work ↓</a>
      </div>
      <div className="now">
        <small>Now dialling</small>
        <b id="nowt">{`${String(current + 1).padStart(2, '0')} · ${themes[current].name}`}</b>
      </div>
      <div className="fig" id="fig" ref={figure}>
        <img src="/images/projects/amanda1.png" alt="Illustration of Amanda in a backwards cap and white hoodie, hands in pockets" />
      </div>
      <div className="pick" id="pick" aria-hidden="true" style={{ opacity: used ? 0 : undefined }}>
        <span>Pick your vibe</span>
        <svg viewBox="0 0 70 40" fill="none" stroke="currentColor" strokeWidth="3.5"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4C8 24 28 34 58 33" /><path d="M47 24l12 9-10 8" />
        </svg>
      </div>
      <RotaryDial current={current} onStart={() => setUsed(true)} onSelect={select} />
    </section>
  )
}
