import { motion } from 'framer-motion'
import './Clients.css'

const logos = [
  { src: '/images/kazakhtelecom-removebg-preview.png', alt: 'Казахтелеком' },
  { src: '/images/olx.jpg', alt: 'OLX Kazakhstan' },
  { src: '/images/kazenergy.png', alt: 'KazEnergy' },
  { src: '/images/lombard-removebg-preview.png', alt: 'Birinshi Lombard' },
]

// Тройной повтор для бесшовного цикла
const track = [...logos, ...logos, ...logos]

export default function Clients() {
  return (
    <section className="section section--alt" id="clients">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center' }}
        >
          <span className="section-tag">Клиенты</span>
          <h2 className="section-heading">Нам доверяют</h2>
        </motion.div>
      </div>

      <div className="marquee">
        <div className="marquee__track">
          {track.map((logo, i) => (
            <div key={i} className="marquee__item">
              <img src={logo.src} alt={logo.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
