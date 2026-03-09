import { motion } from 'framer-motion'
import { FaTooth, FaTeethOpen, FaXRay, FaShieldAlt, FaStar, FaHeartbeat } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  teeth: FaTeethOpen,
  sparkle: FaStar,
  tooth: FaTooth,
  root: FaHeartbeat,
  xray: FaXRay,
  shield: FaShieldAlt,
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-20 sm:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-primary-dark/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Nuestros Servicios</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-3">
            Cuidamos cada detalle de tu{' '}
            <span className="text-accent">sonrisa</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaTooth
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:bg-accent/10 hover:border-accent/30 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/30 transition-colors">
                  <Icon className="text-accent text-2xl" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{service.description}</p>
                {service.price && (
                  <span className="inline-block bg-accent/15 text-accent text-sm font-semibold px-3 py-1 rounded-full">
                    {service.price}
                  </span>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
