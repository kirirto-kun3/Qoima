import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './TeamTeaser.css'

const avatars = [
  '/images/team/Bahr.jpg',
  '/images/team/Dimash.jpg',
  '/images/team/Kazhy.jpg',
  '/images/team/Zein.jpg',
  '/images/team/Jafar_1.jpg',
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function TeamTeaser() {
  return (
    <section className="section" id="team">
      <div className="container">
        <div className="team-teaser">
          <motion.div className="team-teaser__photo" {...fadeUp}>
            <div className="img-wrap">
              <img src="/images/training_2.JPG" alt="Команда Qoima на тренинге" />
            </div>
          </motion.div>

          <motion.div
            className="team-teaser__text"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
          >
            <span className="section-tag">Команда</span>
            <h2 className="section-heading">Сильнейшие инженеры Казахстана</h2>
            <p className="team-teaser__desc">
              За вашим проектом стоят выпускники N-Factorial, экс-разработчики
              ведущих банков и инженеры мирового уровня в AI и робототехнике.
              Лично ведут проект — от первой строки кода до запуска.
            </p>

            <div className="team-teaser__avatars">
              {avatars.map((src, i) => (
                <div key={src} className="team-teaser__avatar" style={{ zIndex: avatars.length - i }}>
                  <img src={src} alt="" loading="lazy" />
                </div>
              ))}
              <div className="team-teaser__count">Команда экспертов</div>
            </div>

            <Link to="/team" className="btn btn--primary">
              Познакомиться с командой →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
