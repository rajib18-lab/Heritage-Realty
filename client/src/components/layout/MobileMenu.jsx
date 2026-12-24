import { X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import { NAV_LINKS } from './Navbar.jsx'

/**
 * Full-screen mobile navigation overlay. Large touch targets,
 * simple slide/fade transition, closes on link click or backdrop tap.
 */
function MobileMenu({ isOpen, onClose }) {
  return (
    <div
      className={[
        'fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ease-out',
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
      ].join(' ')}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/40"
      />

      {/* Panel */}
      <div
        className={[
          'absolute top-0 right-0 h-full w-full max-w-sm bg-ivory shadow-xl',
          'flex flex-col transition-transform duration-200 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-border-gray">
          <span className="font-heading text-lg text-charcoal font-semibold">Menu</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 -mr-2 text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col px-5 py-4" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                [
                  'py-4 text-lg font-medium border-b border-border-gray transition-colors duration-200',
                  isActive ? 'text-gold' : 'text-charcoal',
                ].join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-5">
          <WhatsAppButton label="Chat on WhatsApp" className="w-full" />
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
