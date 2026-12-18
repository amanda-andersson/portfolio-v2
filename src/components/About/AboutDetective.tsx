import { useLayoutEffect, useRef, useState } from 'react'
import './AboutDetective.scss'

export default function AboutDetective() {
  const [replay, setReplay] = useState(0)
  const detective = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const svg = detective.current!
    const intro = svg.parentElement!

    function measureWalk() {
      // One full stride covers 36 units in the 100-unit-tall drawing.
      const stride = svg.getBoundingClientRect().height * 0.36
      if (!stride) return
      const strides = Math.max(1, Math.round(intro.clientWidth * 0.375 / stride))
      svg.style.setProperty('--strides', String(strides))
    }

    measureWalk()
    const observer = new ResizeObserver(() => {
      // Extending a finished CSS animation would restart the return walk.
      const animations = svg.getAnimations({ subtree: true })
      if (animations.length && animations.every(animation => animation.playState === 'finished')) return
      measureWalk()
    })
    observer.observe(intro)
    observer.observe(svg)
    return () => observer.disconnect()
  }, [replay])

  return (
    <svg
      ref={detective}
      className="detective"
      viewBox="0 0 200 100"
      aria-hidden="true"
      onMouseEnter={event => {
        const svg = event.currentTarget
        if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
        if (svg.getAnimations({ subtree: true }).some(animation => animation.playState === 'running')) return
        setReplay(value => value + 1)
      }}
    >
      <g key={replay} className="detective__walk">
        <g className="detective__turn">
          <path className="detective__leg" d="M144 64Q142 80 135 99h-6" />
          <path className="detective__leg detective__leg--back" d="M144 64Q151 82 153 99h-6" />
          <g className="detective__body">
            <path d="M144 64Q146 49 143 37" />
            <g transform="rotate(-10 144 21)">
              <path d="M145 4C123 3 120 35 142 37S168 3 143 4" />
              <path d="M134 18v2m11-3v2" strokeWidth="3" />
              <path d="M135 26Q141 32 148 24" />
            </g>
            <path className="detective__arm" d="M144 43Q160 50 155 66" />
            <g className="detective__glass">
              <path d="M144 43Q136 62 118 60" />
              <circle cx="112" cy="34" r="14" strokeWidth="3" />
              <path d="M103 32Q104 26 110 25" />
              <path d="M115 48L119 65" strokeWidth="5" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}
