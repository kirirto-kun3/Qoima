import { motion } from 'framer-motion'
import './Footer.css'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6 },
}

export default function Footer() {
  return (
    <footer className="section section--alt footer" id="contact">
      <div className="container">
        <motion.div className="footer__top" {...fadeUp}>
          <span className="section-tag">Контакты</span>
          <h2 className="section-heading">Обсудим ваш проект?</h2>
          <p className="footer__desc">
            Напишите нам напрямую — ответим в течение часа в рабочее время.
          </p>
        </motion.div>

        <motion.div className="footer__buttons" {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
          <a href="https://t.me/KabanbayBatyr" target="_blank" rel="noopener noreferrer" className="footer__btn footer__btn--tg">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.03-1.99 1.27-5.63 3.72-.53.37-1.01.55-1.44.54-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.88.03-.24.37-.49 1.02-.75 3.98-1.73 6.64-2.88 7.97-3.44 3.8-1.58 4.59-1.86 5.1-1.87.11 0 .37.03.54.17.14.12.18.28.2.47-.01.06.01.24 0 .38z"/></svg>
            <div className="footer__btn-text">
              <span className="footer__btn-label">Написать в Telegram</span>
              <span className="footer__btn-sub">@KabanbayBatyr</span>
            </div>
          </a>

          <a href="https://wa.me/87052975321" target="_blank" rel="noopener noreferrer" className="footer__btn footer__btn--wa">
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.019-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            <div className="footer__btn-text">
              <span className="footer__btn-label">Написать в WhatsApp</span>
              <span className="footer__btn-sub">+7 705 297 53 21</span>
            </div>
          </a>

          <a href="mailto:b_zurgambayev@qoima.com.kz" className="footer__btn footer__btn--email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <div className="footer__btn-text">
              <span className="footer__btn-label">Написать на Email</span>
              <span className="footer__btn-sub">b_zurgambayev@qoima.com.kz</span>
            </div>
          </a>

          <a href="tel:+77052975321" className="footer__btn footer__btn--phone">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            <div className="footer__btn-text">
              <span className="footer__btn-label">Позвонить</span>
              <span className="footer__btn-sub">+7 705 297 53 21</span>
            </div>
          </a>
        </motion.div>

        <motion.div className="footer__ceo" {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.2 }}>
          <span className="footer__ceo-name">Бахредин Зургамбаев</span>
          <span className="footer__ceo-role">CEO, Qoima Automation</span>
        </motion.div>

        <div className="footer__bottom">
          <span>&copy; 2024–2026 Qoima Automation</span>
          <span>Казахстан, Атырау</span>
        </div>
      </div>
    </footer>
  )
}
