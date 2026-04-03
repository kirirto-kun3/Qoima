import { motion } from 'framer-motion'
import './Services.css'

const items = [
  {
    num: '01',
    title: 'Разработка ПО',
    desc: 'CRM, ERP, веб-приложения, мобильные приложения, API-интеграции. От идеи до продакшена.',
    /* ФОТО: services-software.jpg — скриншот или фото процесса разработки, 600x400px */
  },
  {
    num: '02',
    title: 'Промышленная автоматизация',
    desc: 'PLC-программирование, SCADA-системы, автоматизация конвейеров и производственных процессов.',
    /* ФОТО: services-industrial.jpg — фото промышленного оборудования или PLC, 600x400px */
  },
  {
    num: '03',
    title: 'ИИ и обучение',
    desc: 'Внедрение AI в бизнес-процессы, корпоративные тренинги, автоматизация рутины.',
    /* ФОТО: services-ai.jpg — фото тренинга или AI-визуализация, 600x400px */
  },
]

export default function Services() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <span className="section-tag">Что мы делаем</span>
        <h2 className="section-heading">Три направления автоматизации</h2>
        <p className="section-sub" style={{ marginBottom: 48 }}>
          Закрываем полный цикл — от консалтинга до внедрения и поддержки.
        </p>

        <div className="services__list">
          {items.map((item, i) => (
            <motion.article
              key={item.num}
              className="services__item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="services__num">{item.num}</span>
              <div className="services__body">
                <h3 className="services__title">{item.title}</h3>
                <p className="services__desc">{item.desc}</p>
              </div>
              <span className="services__arrow">&rarr;</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
