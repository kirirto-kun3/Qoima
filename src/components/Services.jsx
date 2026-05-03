import { motion } from 'framer-motion'
import './Services.css'

const items = [
  {
    num: '01',
    title: 'Разработка ПО',
    desc: 'Делаем системы под ваш бизнес: CRM (учёт клиентов), ERP (учёт всего), сайты, мобильные приложения, интеграции с внешними сервисами. От идеи до работающего продукта в проде.',
  },
  {
    num: '02',
    title: 'Промышленная автоматизация',
    desc: 'Программируем PLC и SCADA — это «мозги», которые управляют станками и конвейерами. Заменяем ручной труд на стабильную автоматику.',
  },
  {
    num: '03',
    title: 'ИИ и обучение',
    desc: 'Внедряем AI в ежедневную работу и учим команду им пользоваться. Меньше рутины, больше времени на то, что реально приносит деньги.',
  },
]

export default function Services() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <span className="section-tag">Что мы делаем</span>
        <h2 className="section-heading">Три направления автоматизации</h2>
        <p className="section-sub" style={{ marginBottom: 48 }}>
          Закрываем полный цикл — от первого разговора до запуска и поддержки.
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
              <span className="services__arrow">→</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
