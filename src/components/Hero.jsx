import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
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
            Разрабатываем софт, внедряем промышленную автоматизацию
            и обучаем команды работе с ИИ. Инженерный подход — измеримый результат.
          </p>
          <div className="hero__btns">
            <a href="#contact" className="btn btn--primary" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Обсудить проект &rarr;
            </a>
            <a href="#cases" className="btn btn--outline" onClick={e => { e.preventDefault(); document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' }) }}>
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
