import { SITE_CONFIG } from '../config/site.js'

const DEFAULT_MESSAGE =
  "Hi, I'm interested in your properties. Could you share more details?"

export function buildWhatsAppUrl(message = DEFAULT_MESSAGE) {
  const number = SITE_CONFIG.whatsappNumber.replace(/\D/g, '')
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${number}?text=${encodedMessage}`
}
