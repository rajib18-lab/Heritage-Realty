import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../../utils/whatsapp.js'

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
}

/**
 * WhatsApp click-to-chat CTA. Pass a contextual message for a property enquiry.
 */
function WhatsAppButton({
  message,
  label = 'Chat on WhatsApp',
  size = 'md',
  className = '',
  iconOnly = false,
}) {
  const href = buildWhatsAppUrl(message)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-sm font-medium',
        'bg-whatsapp text-white hover:bg-whatsapp/90',
        'transition-colors duration-200 ease-out',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
        iconOnly ? 'p-3' : SIZE_STYLES[size],
        className,
      ].join(' ')}
    >
      <MessageCircle className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      {!iconOnly && <span>{label}</span>}
    </a>
  )
}

export default WhatsAppButton
