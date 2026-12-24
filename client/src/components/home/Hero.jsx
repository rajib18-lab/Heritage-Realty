import { Link } from 'react-router-dom'
import Button from '../common/Button.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import PropertySearchBar from '../property/PropertySearchBar.jsx'
import PageMeta from '../common/PageMeta.jsx'

/**
 * Homepage hero. Communicates what the company does, where it
 * operates, and how to enquire — per CLAUDE.md section 8.
 */
function Hero() {
  return (
    <section className="relative">
      <PageMeta title="Property in Kolkata" description="Explore homes, rentals and commercial property across Kolkata with personal guidance from Heritage Realty." />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Copy */}
          <div>
            <span className="text-meta font-semibold uppercase tracking-wide text-gold">
              Kolkata & Surrounding Areas
            </span>
            <h1 className="text-h1 text-charcoal mt-3">
              Find a home that feels like it was made for you.
            </h1>
            <p className="text-body text-text-gray mt-5 max-w-lg">
              Heritage Realty is a boutique property consultancy helping
              families and investors buy, rent and discover apartments,
              villas and plots across Kolkata — with honest guidance at
              every step.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Button as={Link} to="/properties" variant="primary" size="lg">
                View Properties
              </Button>
              <WhatsAppButton label="Chat on WhatsApp" size="md" />
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-4/3 rounded-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80"
                alt="A modern residential apartment building in Kolkata"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="mt-12 lg:mt-16 mb-4">
          <PropertySearchBar />
        </div>
      </div>
    </section>
  )
}

export default Hero
