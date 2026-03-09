import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaInstagram, FaDirections } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="relative py-20 sm:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-primary-dark" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Encuéntranos</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-3">
            Visítanos en{' '}
            <span className="text-accent">{siteConfig.location.mall}</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaMapMarkerAlt className="text-accent text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">Dirección</h3>
                <p className="text-white/70">
                  {siteConfig.location.mall}, {siteConfig.location.local}
                </p>
                <p className="text-white/50 text-sm mt-1">{siteConfig.location.directions}</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaClock className="text-accent text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">Horario</h3>
                <p className="text-white/70">{siteConfig.hours.label}</p>
                <p className="text-accent font-semibold">{siteConfig.hours.weekdays}</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaPhoneAlt className="text-accent text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">Teléfonos</h3>
                <div className="space-y-1">
                  {siteConfig.phones.map((p) => (
                    <a
                      key={p.number}
                      href={`tel:+507${p.number.replace('-', '')}`}
                      className="block text-white/70 hover:text-accent transition-colors"
                    >
                      {p.number}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FaInstagram className="text-accent text-xl" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">Síguenos</h3>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-light transition-colors"
                >
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden min-h-[400px]"
          >
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
              alt="Clínica dental moderna"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <a
                href={siteConfig.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <FaDirections />
                Cómo Llegar
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
