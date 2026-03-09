import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const highlights = [
  'Precios accesibles para toda la familia',
  'Tecnología de diagnóstico digital',
  'Atención personalizada y amable',
  'Ubicación conveniente en el mall',
]

export default function About() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-surface" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
                alt="Clínica dental moderna en Los Andes Mall"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent rounded-2xl p-5 shadow-xl hidden sm:block">
              <p className="font-heading font-bold text-2xl text-white">7</p>
              <p className="text-white/80 text-sm">Días a la semana</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Sobre Nosotros</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl mt-3 mb-6">
              Tu clínica dental de confianza en{' '}
              <span className="text-accent">{siteConfig.location.mall}</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              En <strong className="text-white">{siteConfig.businessName}</strong>, liderados por el{' '}
              <strong className="text-white">{siteConfig.doctor}</strong>, nos dedicamos a transformar
              sonrisas con tratamientos de calidad a precios que se ajustan a tu presupuesto. Nuestra
              clínica cuenta con equipos modernos y un equipo comprometido con tu bienestar dental.
            </p>
            <div className="space-y-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-accent flex-shrink-0" />
                  <span className="text-white/80">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
