import { FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center font-heading font-black text-white text-sm">
                TC
              </div>
              <div>
                <span className="font-heading font-bold text-lg block">{siteConfig.businessName}</span>
                <span className="text-accent text-xs">Odontología y Ortodoncia</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-4">Servicios</h4>
            <ul className="space-y-2">
              {siteConfig.services.slice(0, 4).map((s) => (
                <li key={s.id}>
                  <a href="#servicios" className="text-white/50 hover:text-accent text-sm transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-4">Contacto</h4>
            <ul className="space-y-3">
              {siteConfig.phones.map((p) => (
                <li key={p.number} className="flex items-center gap-2 text-white/50 text-sm">
                  <FaPhoneAlt className="text-accent text-xs" />
                  <a href={`tel:+507${p.number.replace('-', '')}`} className="hover:text-accent transition-colors">
                    {p.number}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2 text-white/50 text-sm">
                <FaInstagram className="text-accent text-xs" />
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                  {siteConfig.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-4">Horario</h4>
            <div className="text-white/50 text-sm space-y-1">
              <p>{siteConfig.hours.label}</p>
              <p className="text-accent font-semibold">{siteConfig.hours.weekdays}</p>
            </div>
            <div className="flex items-start gap-2 mt-4 text-white/50 text-sm">
              <FaMapMarkerAlt className="text-accent text-xs mt-1 flex-shrink-0" />
              <span>{siteConfig.location.mall}, {siteConfig.location.local}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} {siteConfig.businessName}. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-sm">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/60 hover:text-accent transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
