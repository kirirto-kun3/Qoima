import { motion } from 'framer-motion'
import './Cases.css'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function Cases() {
  return (
    <section className="section" id="cases">
      <div className="container">
        <span className="section-tag">Кейсы</span>
        <h2 className="section-heading">Реальные проекты — реальные цифры</h2>
        <p className="section-sub" style={{ marginBottom: 56 }}>
          Каждый кейс — это конкретная задача и измеримый результат, а не красивая картинка.
        </p>

        <motion.div className="case-main" {...fadeUp}>
          <div className="case-main__text">
            <span className="case-main__tag">Флагманский кейс</span>
            <h3 className="case-main__title">PackSmart — оптимизация упаковки мебели</h3>
            <p className="case-main__desc">
              Сделали систему, которая сама считает, как разложить мебель в коробки
              без потерь места. То, что технолог делал вручную 5 часов, теперь
              рассчитывается за секунду.
            </p>
            <div className="case-main__metrics">
              <div className="metric">
                <span className="metric__value">5ч → 1с</span>
                <span className="metric__label">время расчёта</span>
              </div>
              <div className="metric">
                <span className="metric__value">18 000×</span>
                <span className="metric__label">ускорение</span>
              </div>
              <div className="metric">
                <span className="metric__value">3 мес</span>
                <span className="metric__label">окупаемость</span>
              </div>
            </div>
          </div>
          <div className="case-main__photos">
            <div className="img-wrap">
              <img src="/images/packing_mebel_1.jpg" alt="PackSmart — схема упаковки" />
            </div>
            <div className="img-wrap">
              <img src="/images/packing_mebel_2.jpg" alt="PackSmart — продажи" />
            </div>
          </div>
        </motion.div>

        <div className="cases-grid">
          <motion.article className="case-card" {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
            <div className="case-card__photo img-wrap">
              <img src="/images/2022-09-CS-Paintball-01.jpg" alt="Геймификация пейнтбола" />
            </div>
            <div className="case-card__body">
              <h4 className="case-card__title">Геймификация пейнтбола</h4>
              <p className="case-card__desc">
                Электронные «бомбы» в стиле Counter-Strike. Сделали всё —
                от прошивки микроконтроллеров до мобильного приложения.
              </p>
            </div>
          </motion.article>

          <motion.article className="case-card" {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 }}>
            <div className="case-card__photo img-wrap">
              <img src="/images/training_3.jpg" alt="Корпоративное обучение ИИ" />
            </div>
            <div className="case-card__body">
              <h4 className="case-card__title">Корпоративное обучение ИИ</h4>
              <p className="case-card__desc">
                Обучили 6+ компаний работе с AI-инструментами. Тренинги,
                внедрение в процессы, автоматизация рутины.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
