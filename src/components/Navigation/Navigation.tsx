import { useEffect, useRef, useState } from 'react'
import './Navigation.scss'

const links = [
  { label: 'Home', href: '/#top' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const first = close.current!
    const menu = first.parentElement!
    const last = menu.querySelector<HTMLAnchorElement>('a:last-child')!
    first.focus()
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Tab') {
        const boundary = event.shiftKey ? first : last
        if (!menu.contains(document.activeElement) || document.activeElement === boundary) {
          event.preventDefault()
          const target = event.shiftKey ? last : first
          target.focus()
        }
      }
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  const items = links.map(({ label, href }) => (
    <a key={label} href={href}
      onClick={() => setOpen(false)}>{label}</a>
  ))

  return (
    <>
      <header className="pad">
        <a className="logo" href="/#top">Amanda.</a>
        <nav className="topnav" aria-label="Main">{items}</nav>
        <button className="pill" id="mbtn" ref={trigger} aria-label="Open menu"
          aria-controls="menu" aria-expanded={open} onClick={() => setOpen(true)}>
          Menu <span className="burger"><i /><i /><i /></span>
        </button>
      </header>
      <nav className={open ? 'menu open' : 'menu'} id="menu" aria-label="Menu" inert={!open}>
        <button className="pill" id="mx" ref={close} onClick={() => {
          setOpen(false)
          trigger.current?.focus()
        }}>Close ✕</button>
        {items}
      </nav>
    </>
  )
}
