import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './TeamPage.css'

const team = [
  {
    photo: '/images/team/Bahr.jpg',
    name: 'Бахредин Зургамбаев',
    role: 'Основатель и CEO',
    short: 'Превращает сырые идеи в продукты, которые работают и приносят деньги.',
    bullets: [
      'Бывший ведущий разработчик в Банке ЦентрКредит',
      'Технический ментор школы N-Factorial',
      'Соучредитель IT-инкубатора',
    ],
  },
  {
    photo: '/images/team/Zein.jpg',
    name: 'Зейнадин Зургамбаев',
    role: 'Software Engineer',
    short: 'Делает то, что видит клиент: интерфейсы и бизнес-логику. Берёт сырую задачу и доводит до релиза.',
    bullets: [
      'Выпускник N-Factorial — школы, через которую проходят сильнейшие разработчики Казахстана',
      'Закрывает фронт и продуктовую логику',
      'Отвечает за продакшн-релизы',
    ],
  },
  {
    photo: '/images/team/Dimash.jpg',
    name: 'Димаш',
    role: 'CTO',
    short: 'Делает так, чтобы под капотом всё работало быстро и не падало под нагрузкой.',
    bullets: [
      'Технический директор',
      'Backend и архитектура систем',
      'Отвечает за стабильность под нагрузкой',
    ],
  },
  {
    photo: '/images/team/Kazhy.jpg',
    name: 'Қажымұқан',
    role: 'AI Robotics Engineer',
    short: 'Учит роботов «видеть» камерой и «понимать» речь. Собрал больше 30 платформ — от роботов-рук до дронов.',
    bullets: [
      'Современный AI для роботов: VLA, VLM, имитационное обучение',
      'Полный стек: симуляция → AI-модели → встроенные системы → железо',
      '30+ собранных платформ: манипуляторы, роверы, БПЛА, ЧПУ',
    ],
  },
  {
    photo: '/images/team/Jafar_1.jpg',
    name: 'Джафар Мажитов',
    role: 'Lead Algorithm Engineer',
    short: 'Если задачу нельзя решить «в лоб» — это к нему. Пишет код, который на больших объёмах работает в разы быстрее.',
    bullets: [
      'Алгоритмы и структуры данных',
      'Software-разработка вычислительной части',
      'Оптимизация производительности',
    ],
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
}

export default function TeamPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <main className="team-page">
      <section className="team-page__hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link to="/" className="team-page__back">← На главную</Link>
            <span className="section-tag">Команда</span>
            <h1 className="team-page__title">
              Одна из сильнейших инженерных команд&nbsp;<span>Казахстана</span>
            </h1>
            <p className="team-page__lead">
              Выпускники N-Factorial, экс-разработчики Банка ЦентрКредит, инженеры
              мирового уровня в области AI и робототехники. Каждый специалист
              лично ведёт ваш проект — от первой строки кода до запуска в продакшен.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="team-page__list section">
        <div className="container">
          {team.map((member, i) => (
            <motion.article
              key={member.name}
              className="team-card"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: (i % 2) * 0.1 }}
            >
              <div className="team-card__photo">
                <img src={member.photo} alt={member.name} loading="lazy" />
              </div>
              <div className="team-card__body">
                <span className="team-card__role">{member.role}</span>
                <h2 className="team-card__name">{member.name}</h2>
                <p className="team-card__short">{member.short}</p>
                <ul className="team-card__bullets">
                  {member.bullets.map(b => (
                    <li key={b}><span className="team-card__dot" />{b}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="team-page__cta section section--alt">
        <div className="container team-page__cta-inner">
          <h2 className="section-heading">Готовы обсудить ваш проект?</h2>
          <p className="team-page__cta-desc">
            Напишите нам — на связь выйдет инженер, который и возглавит работу
            над задачей. Отвечаем в течение часа в рабочее время.
          </p>
          <Link to="/#contact" className="btn btn--primary">Обсудить проект →</Link>
        </div>
      </section>
    </main>
  )
}
