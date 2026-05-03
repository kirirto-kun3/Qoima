import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import './Hero.css'

export default function Hero() {
  const navigate = useNavigate()
  const location = useLocation()

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate(`/#${id}`)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="container hero__inner">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="hero__tag">IT-компания из Казахстана</p>
          <h1 className="hero__title">
            Автоматизация,<br />которая <span>работает</span>
          </h1>
          <p className="hero__sub">
            Делаем софт под бизнес, автоматизируем производство и учим
            команды работать с ИИ. Без слайдов — только то, что приносит результат.
          </p>
          <div className="hero__btns">
            <a href="/#contact" className="btn btn--primary" onClick={scrollTo('contact')}>
              Обсудить проект →
            </a>
            <a href="/#cases" className="btn btn--outline" onClick={scrollTo('cases')}>
              Наши кейсы
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__photo"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="img-wrap">
            <img src="/images/working_process.jpg" alt="Команда Qoima за работой" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
