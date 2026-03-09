import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 to-primary/90" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-6">
            ¿Listo para transformar tu{' '}
            <span className="text-accent">sonrisa</span>?
          </h2>
          <p className="text-white/70 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Agenda tu cita hoy y da el primer paso hacia la sonrisa que siempre quisiste.
            ¡Te esperamos!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.primaryWhatsApp + siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-dark text-white font-bold px-10 py-4 rounded-full text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-lg shadow-accent/30"
            >
              <FaWhatsapp className="text-2xl" />
              Escribir por WhatsApp
            </a>
            <a
              href={`tel:+507${siteConfig.phones[0].number.replace('-', '')}`}
              className="border-2 border-white/30 hover:border-accent text-white font-semibold px-10 py-4 rounded-full text-lg flex items-center justify-center gap-3 transition-all hover:bg-white/5"
            >
              <FaPhoneAlt />
              Llamar Ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
