import { motion } from 'framer-motion'
import { FaWhatsapp, FaCheckSquare, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promo() {
  const { promo } = siteConfig

  return (
    <section id="promo" className="relative py-20 sm:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-accent-dark via-accent to-primary" />
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-primary-dark/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 text-white font-semibold text-sm px-4 py-1.5 rounded-full mb-6">
              <FaClock />
              Válido hasta el {promo.validUntil}
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-white">
              {promo.title}
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Prepara la sonrisa de tus hijos para el nuevo año escolar con nuestros paquetes especiales.
            </p>
            <a
              href={siteConfig.primaryWhatsApp + siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-accent-dark font-bold px-8 py-4 rounded-full text-lg hover:bg-cream transition-all hover:scale-105 shadow-xl"
            >
              <FaWhatsapp className="text-2xl" />
              ¡Reserva Ahora!
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-white/20"
          >
            <h3 className="font-heading font-bold text-2xl mb-8 text-center">
              {promo.subtitle}
            </h3>
            <div className="space-y-5">
              {promo.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
                  className="flex items-center justify-between bg-white/10 rounded-xl px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <FaCheckSquare className="text-white text-lg" />
                    <span className="font-semibold text-lg">{item.name}</span>
                  </div>
                  <span className="font-heading font-bold text-xl text-white">
                    {item.price}
                  </span>
                </motion.div>
              ))}
            </div>
            <p className="text-white/60 text-sm text-center mt-6">{promo.note}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
