import { Fragment, useEffect, useRef, useState } from 'react'
import { themes } from '../../data/themes'
import { reducedMotion } from '../../reducedMotion'
import './RotaryDial.scss'

const mobile = window.matchMedia('(max-width: 820px)')

function positions(compact: boolean) {
  const angles = compact ? [-34, -17, 0, 17, 34] : [-40, -20, 0, 20, 40]
  return angles.map(angle => {
    const radians = angle * Math.PI / 180
    return { angle, cx: 550 + Math.sin(radians) * 470, cy: 550 - Math.cos(radians) * 470 }
  })
}

type Props = {
  current: number
  onStart: () => void
  onSelect: (index: number) => void
}

export default function RotaryDial({ current, onStart, onSelect }: Props) {
  const [points, setPoints] = useState(() => positions(mobile.matches))
  const [spinning, setSpinning] = useState(false)
  const rotor = useRef<SVGGElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const resize = () => setPoints(positions(mobile.matches))
    mobile.addEventListener('change', resize)
    return () => {
      mobile.removeEventListener('change', resize)
      clearTimeout(timer.current)
    }
  }, [])

  function dial(index: number) {
    if (spinning) return
    onStart()
    if (reducedMotion.matches) {
      onSelect(index)
      return
    }
    setSpinning(true)
    const style = rotor.current!.style
    const originalAngle = 90 - points[index].angle
    // At full rotation, leave one hole spacing beyond the rightmost fixed ring.
    const spacing = points[1].angle - points[0].angle
    const minimumAngle = points[points.length - 1].angle - points[0].angle + spacing
    const angle = Math.max(originalAngle, minimumAngle)
    style.transition = 'transform .65s cubic-bezier(.45,0,.25,1)'
    style.transform = 'rotate(' + angle + 'deg)'
    timer.current = window.setTimeout(() => {
      onSelect(index)
      const duration = 0.35 + originalAngle / 200
      style.transition = 'transform ' + duration + 's cubic-bezier(.3,.6,.5,1)'
      style.transform = 'rotate(0deg)'
      timer.current = window.setTimeout(() => setSpinning(false), duration * 1000)
    }, 720)
  }

  return (
    <div className={spinning ? 'dial spin' : 'dial'}>
      <svg viewBox="0 0 1100 1100" role="group" aria-label="Rotary dial: pick a number to change the colour theme">
        <defs>
          <mask id="holes">
            <rect width="1100" height="1100" fill="#fff" />
            <g id="hm">{points.map(({ angle, cx, cy }) => (
              <circle key={angle} cx={cx} cy={cy} r="46" fill="#000" />
            ))}</g>
          </mask>
        </defs>
        <circle cx="550" cy="550" r="552" fill="var(--dial-well, var(--plate))" />
        <g id="nums">{points.map(({ angle, cx, cy }, i) => (
          <text key={angle} x={cx} y={cy + 16} textAnchor="middle" fontFamily="Outfit,sans-serif"
            fontWeight="600" fontSize="46" fill="var(--dial-detail, var(--ink))" className={i === current ? 'on' : undefined}>
            {i + 1}
          </text>
        ))}</g>
        <g id="rot" ref={rotor}>
          <circle cx="550" cy="550" r="550" fill="var(--disc)" mask="url(#holes)" />
          <circle cx="550" cy="550" r="520" fill="none" stroke="var(--g)" strokeWidth="3" opacity=".35" />
          <g id="rings">{points.map(({ angle, cx, cy }) => (
            <circle key={angle} cx={cx} cy={cy} r="52" fill="none" stroke="var(--g)" strokeWidth="4" opacity=".55" />
          ))}</g>
        </g>
        <g id="hits">{points.map(({ angle, cx, cy }, i) => (
          <Fragment key={angle}>
            <circle className="hit" data-k={i} cx={cx} cy={cy} r="56" tabIndex={0} role="button"
              aria-label={`Dial ${i + 1}: ${themes[i].name}`} aria-pressed={i === current}
              onClick={() => dial(i)}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  dial(i)
                }
              }}>
              <title>{`${i + 1} · ${themes[i].name}`}</title>
            </circle>
            <circle className="hl" cx={cx} cy={cy} r="58" />
          </Fragment>
        ))}</g>
        <circle className="sel" id="sel" r="66" cx={points[current].cx} cy={points[current].cy} />
      </svg>
    </div>
  )
}
