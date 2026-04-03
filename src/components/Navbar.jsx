import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const links = [
  { id: 'services', label: 'Услуги' },
  { id: 'cases', label: 'Кейсы' },
  { id: 'team', label: 'Команда' },
  { id: 'contact', label: 'Контакты' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#" className="nav__logo" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          Qoima
        </a>

        <ul className="nav__links">
          {links.map(l => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={e => go(e, l.id)}>{l.label}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn--primary nav__cta" onClick={e => go(e, 'contact')}>
          Обсудить проект
        </a>

        <button className="nav__burger" onClick={() => setOpen(!open)} aria-label="Меню">
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
          <span className={open ? 'open' : ''} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.id}
                href={`#${l.id}`}
                className="nav__overlay-link"
                onClick={e => go(e, l.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                {l.label}
              </motion.a>
            ))}
            <a href="#contact" className="btn btn--primary" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }} onClick={e => go(e, 'contact')}>
              Обсудить проект
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
