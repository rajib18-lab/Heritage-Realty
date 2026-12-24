import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import { NAV_LINKS } from './Navbar.jsx'
import { SITE_CONFIG } from '../../config/site.js'

/**
 * Site footer with shared agency contact configuration.
 */
function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-heading text-xl font-semibold">
              Heritage <span className="text-gold">Realty</span>
            </span>
            <p className="text-white/70 text-sm mt-3 leading-relaxed max-w-xs">
              A boutique property consultancy helping you buy, rent and
              invest with confidence across Kolkata and its growing suburbs.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-meta font-semibold uppercase tracking-wide text-white/60">
              Navigate
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/80 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-meta font-semibold uppercase tracking-wide text-white/60">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-gold transition-colors duration-200">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-gold transition-colors duration-200"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          {/* WhatsApp CTA */}
          <div>
            <h4 className="text-meta font-semibold uppercase tracking-wide text-white/60">
              Have a question?
            </h4>
            <p className="text-sm text-white/80 mt-4">
              Ask about a listing or contact our team to arrange a property visit.
            </p>
            <div className="mt-4">
              <WhatsAppButton label="Chat on WhatsApp" />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center sm:text-left">
          <p className="text-meta text-white/60">
            © {year} Heritage Realty. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
