import { motion } from 'framer-motion'
import './Team.css'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function Team() {
  return (
    <section className="section" id="team">
      <div className="container">
        <div className="team__grid">
          <motion.div className="team__photo" {...fadeUp}>
            <div className="img-wrap">
              <img src="/images/training_1.jpg" alt="Команда Qoima на тренинге" />
            </div>
          </motion.div>

          <motion.div className="team__text" {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }}>
            <span className="section-tag">Команда</span>
            <h2 className="section-heading">Мы — инженеры, а&nbsp;не&nbsp;менеджеры</h2>
            <p className="team__desc">
              Компанию возглавляет Бахредин Зургамбаев — CEO с опытом ведущего
              разработчика в Банк ЦентрКредит и ключевого технического специалиста N-Factorial.
            </p>
            <p className="team__desc">
              Каждый в команде — практик. Мы пишем код, программируем контроллеры,
              настраиваем модели. Не рисуем слайды.
            </p>

            <div className="team__stats">
              <div className="team__stat">
                <span className="team__stat-value">12+</span>
                <span className="team__stat-label">инженеров</span>
              </div>
              <div className="team__stat">
                <span className="team__stat-value">50+</span>
                <span className="team__stat-label">проектов</span>
              </div>
              <div className="team__stat">
                <span className="team__stat-value">6+</span>
                <span className="team__stat-label">корп. тренингов</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
