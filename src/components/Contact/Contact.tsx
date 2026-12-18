import type { PointerEvent } from 'react'
import { reducedMotion } from '../../reducedMotion'
import './Contact.scss'

const email = 'hello.amandaandersson@gmail.com'
const links = [
  { label: 'Email', href: `mailto:${email}`, detail: email },
  { label: 'GitHub', href: 'https://github.com/amanda-andersson' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/amanda-andersson-b0780b404/' },
]

function followPointer(event: PointerEvent<HTMLElement>) {
  if (reducedMotion.matches || event.pointerType !== 'mouse') return
  event.currentTarget.querySelectorAll<HTMLElement>('.m').forEach(letter => {
    const rect = letter.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    const distance = Math.hypot(dx, dy)
    const strength = Math.max(0, 1 - distance / 260)
    const x = dx / distance * strength * 14 || 0
    const y = dy / distance * strength * 14 || 0
    letter.style.transform = `translate(${x}px,${y}px) rotate(${dx / 260 * strength * 14}deg) scale(${1 + strength * 0.22})`
  })
}

function resetLetters(event: PointerEvent<HTMLElement>) {
  event.currentTarget.querySelectorAll<HTMLElement>('.m').forEach(letter => {
    letter.style.transform = ''
  })
}

export default function Contact() {
  return (
    <section className="cta" id="contact" onPointerMove={followPointer} onPointerLeave={resetLetters}>
      <div className="pad">
        <div className="in">
          <div>
            <div className="avail"><i />Open to new projects · Sweden</div>
            <h2 id="cool" aria-label="Let's make something cool together">
              <span className="ln" aria-hidden="true">Let's make</span>
              <span className="ln" aria-hidden="true">something</span>
              <span className="ln" aria-hidden="true">
                <span className="cw" id="hl">
                  {'cool'.split('').map((letter, i) => <span className="m" key={i}>{letter}</span>)}
                </span> together
              </span>
            </h2>
          </div>
          <div>
            <div className="links">
              {links.map(({ label, href, detail }) => (
                <a key={label} href={href} target={href.startsWith('https:') ? '_blank' : undefined}
                  rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}>
                  {detail ? <span>{label}<small>{detail}</small></span> : label}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"
                    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 18L18 6M8 6h10v10" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
