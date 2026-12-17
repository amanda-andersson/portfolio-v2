import { useLayoutEffect, useState } from 'react'
import './ThemeSelector.scss'

const themes = ['Original', 'Cherry', 'Electric', 'Burgundy', 'Midnight']
const storageKey = 'portfolio-theme'

function getInitialPosition() {
  try {
    const savedTheme = localStorage.getItem(storageKey)
    if (savedTheme === 'Blush') return themes.indexOf('Electric')
    if (savedTheme === 'Butter') return themes.indexOf('Burgundy')
    return Math.max(0, themes.indexOf(savedTheme ?? ''))
  } catch {
    return 0
  }
}

export default function ThemeSelector() {
  const [position, setPosition] = useState(getInitialPosition)
  const [previousNumber, setPreviousNumber] = useState<string | null>(null)
  const theme = themes[position]
  const number = String(position + 1).padStart(2, '0')
  const next = (position + 1) % themes.length

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(storageKey, theme)
    } catch {
      // The counter still works when storage is disabled.
    }
  }, [theme])

  function flip(button: HTMLButtonElement) {
    const animations = button.getAnimations({ subtree: true })
    if (animations.some(animation => animation instanceof CSSAnimation)) return

    setPreviousNumber(number)
    setPosition(next)
  }

  return (
    <div className="theme-selector">
      <span aria-hidden="true">Pick your vibe</span>
      <svg className="theme-selector__arrow" viewBox="0 0 42 76" aria-hidden="true">
        <path d="M12 3 Q54 35 6 70 M8 52 L5 71 L24 66" />
      </svg>
      <button
        type="button"
        aria-label={`Pick your vibe. Click to flip. Current theme: ${theme}. Switch to ${themes[next]}.`}
        onClick={event => flip(event.currentTarget)}
      >
        <span className="counter" aria-hidden="true">
          <span className="counter__half counter__top">{number}</span>
          <span className="counter__half counter__bottom">{previousNumber ?? number}</span>
          {previousNumber && (
            <span className="counter__flap" key={number}>
              <span className="counter__half counter__top">{previousNumber}</span>
              <span className="counter__half counter__bottom">{number}</span>
            </span>
          )}
          <span className="counter__split" />
        </span>
        CLICK TO FLIP
      </button>
    </div>
  )
}
