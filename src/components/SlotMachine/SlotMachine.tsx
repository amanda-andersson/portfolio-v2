import { useLayoutEffect, useRef } from 'react'
import { reducedMotion } from '../../reducedMotion'
import './SlotMachine.scss'

const reels = [
  {
    label: 'Fuelled by',
    entries: [
      'Fika',
      'Making playlists',
      'Girl power',
      'A little chaos',
      'One more episode',
      'Late-night ideas',
      'Strong coffee',
      'Hot sauce',
    ],
  },
  {
    label: 'Allergic to',
    entries: [
      'Weak coffee',
      'Boring websites',
      'Meetings about meetings',
      'Bad Wi-Fi',
      'Loud chewing',
      'Mansplaining',
      'Straight rom-coms',
      'Spoilers',
    ],
  },
  {
    label: 'Slightly obsessed with',
    entries: [
      'Real Housewives',
      'The Sims',
      'Podcasts',
      'Pop culture',
      'Eurovision',
      'True crime docs',
      'Horror movies',
      'Pickled everything',
    ],
  },
]

export default function SlotMachine() {
  const machine = useRef<HTMLDivElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const pull = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const walk = machine.current!
    const button = pull.current!
    const strips = Array.from(walk.querySelectorAll<HTMLElement>('.strip'))
    const indices = reels.map(() => 0)
    const length = reels[0].entries.length
    const timers: number[] = []
    let autoSpin: number | undefined

    function position(index: number, row: number, duration = 0) {
      const strip = strips[index]
      const height = strip.parentElement!.clientHeight
      strip.style.transition = duration
        ? `transform ${duration}ms cubic-bezier(.15,.85,.25,1.02)`
        : 'none'
      strip.style.transform = `translateY(${-row * height}px)`
    }

    function reset() {
      indices.forEach((value, i) => position(i, length + value))
    }

    function finish() {
      result.current!.textContent = reels.map(({ label, entries }, i) =>
        label + ': ' + entries[indices[i]]
      ).join('. ')
      button.ariaDisabled = 'false'
    }

    function spin() {
      if (button.ariaDisabled === 'true') return
      button.ariaDisabled = 'true'
      const instant = reducedMotion.matches
      strips.forEach((strip, i) => {
        let next = Math.floor(Math.random() * length)
        if (next === indices[i]) {
          next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length
        }
        if (instant) {
          indices[i] = next
          position(i, length + next)
          return
        }
        // Move between identical copies so the reset is invisible.
        position(i, length + indices[i])
        void strip.offsetWidth
        const duration = 1300 + i * 450
        position(i, 3 * length + next, duration)
        indices[i] = next
        timers[i] = window.setTimeout(() => {
          position(i, length + next)
          if (i === strips.length - 1) finish()
        }, duration + 60)
      })
      if (instant) finish()
    }

    function checkVisibility() {
      const rect = walk.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) {
        window.removeEventListener('scroll', checkVisibility)
        if (!reducedMotion.matches) autoSpin = window.setTimeout(spin, 500)
      }
    }

    reset()
    finish()
    button.addEventListener('click', spin)
    window.addEventListener('resize', reset)
    window.addEventListener('scroll', checkVisibility, { passive: true })
    checkVisibility()
    return () => {
      button.removeEventListener('click', spin)
      window.removeEventListener('resize', reset)
      window.removeEventListener('scroll', checkVisibility)
      clearTimeout(autoSpin)
      timers.forEach(timer => clearTimeout(timer))
    }
  }, [])

  return (
    <div className="walk" id="walk" ref={machine}>
      {reels.map(({ label, entries }, i) => (
        <div className="rl" key={label}>
          <small aria-hidden="true">{label}</small>
          <div className="win2" aria-hidden="true">
            <div className="strip" id={'r' + i}>
              {Array.from({ length: 4 }, () => entries).flat().map((entry, row) => (
                <div key={row}>{entry}</div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <div className="spin-result" role="status" ref={result} />
      <button className="pull" id="pull" ref={pull}>Spin</button>
    </div>
  )
}
