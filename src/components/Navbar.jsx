import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

const links = [
  { id: 'services', label: 'Услуги', kind: 'hash' },
  { id: 'cases', label: 'Кейсы', kind: 'hash' },
  { id: 'team', label: 'Команда', kind: 'route', to: '/team' },
  { id: 'contact', label: 'Контакты', kind: 'hash' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const goHash = (e, id) => {
    e.preventDefault()
    setOpen(false)
    if (location.pathname !== '/') {
      navigate(`/#${id}`)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const goRoute = (e, to) => {
    e.preventDefault()
    setOpen(false)
    navigate(to)
  }

  const goHome = (e) => {
    e.preventDefault()
    setOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__logo" onClick={goHome}>
          <img src="/images/logo_qoima.jpg" alt="Qoima" />
          <span>Qoima</span>
        </Link>

        <ul className="nav__links">
          {links.map(l => (
            <li key={l.id}>
              {l.kind === 'route' ? (
                <a href={l.to} onClick={e => goRoute(e, l.to)}>{l.label}</a>
              ) : (
                <a href={`/#${l.id}`} onClick={e => goHash(e, l.id)}>{l.label}</a>
              )}
            </li>
          ))}
        </ul>

        <a href="/#contact" className="btn btn--primary nav__cta" onClick={e => goHash(e, 'contact')}>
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
                href={l.kind === 'route' ? l.to : `/#${l.id}`}
                className="nav__overlay-link"
                onClick={e => l.kind === 'route' ? goRoute(e, l.to) : goHash(e, l.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                {l.label}
              </motion.a>
            ))}
            <a
              href="/#contact"
              className="btn btn--primary"
              style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}
              onClick={e => goHash(e, 'contact')}
            >
              Обсудить проект
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
