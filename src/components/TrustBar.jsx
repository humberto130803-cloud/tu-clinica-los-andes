import { motion } from 'framer-motion'
import { FaUserMd, FaClock, FaMapMarkerAlt, FaShieldAlt } from 'react-icons/fa'

const items = [
  { icon: FaUserMd, label: 'Especialistas Certificados' },
  { icon: FaClock, label: 'Abierto 7 Días' },
  { icon: FaMapMarkerAlt, label: 'En Los Andes Mall' },
  { icon: FaShieldAlt, label: 'Tecnología Moderna' },
]

export default function TrustBar() {
  return (
    <section className="relative bg-gradient-to-r from-primary via-primary-light to-accent py-6 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-3 justify-center"
            >
              <item.icon className="text-white/90 text-xl flex-shrink-0" />
              <span className="text-white font-medium text-sm sm:text-base">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
