import { Link } from 'react-router-dom'
import Button from '../common/Button.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'

/**
 * Final call-to-action section, closing the homepage with a clear
 * next step before the footer — per CLAUDE.md section 8.
 */
function FinalCTA() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-charcoal rounded-md px-6 py-14 sm:px-12 sm:py-16 text-center">
          <h2 className="text-h2 text-white max-w-xl mx-auto">
            Ready to find your next home?
          </h2>
          <p className="text-body text-white/70 mt-4 max-w-lg mx-auto">
            Browse our current listings or speak with our team directly —
            we usually reply within minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Button as={Link} to="/properties" variant="gold" size="lg">
              Explore Properties
            </Button>
            <WhatsAppButton label="Chat on WhatsApp" size="md" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default FinalCTA
