import { ShieldCheck, Compass, Users, Handshake } from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Useful property details',
    description:
      'Review key property information and ask our team about the details you need before arranging a visit.',
  },
  {
    icon: Compass,
    title: 'Local perspective',
    description:
      'Explore neighbourhoods across Kolkata with context on location, connectivity and the kind of homes available.',
  },
  {
    icon: Users,
    title: 'A personal point of contact',
    description:
      'Get help with your search, property questions and viewings through a straightforward conversation with our team.',
  },
  {
    icon: Handshake,
    title: 'Clear next steps',
    description:
      'Understand what to ask, what to compare and what to clarify as you consider a property and plan a visit.',
  },
]

/**
 * Why Choose Us homepage section — 4 core trust signals,
 * per CLAUDE.md section 8.
 */
function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Heritage Realty"
          title="Guidance you can actually rely on"
          description="Buying or renting a home is a big decision. Here's how we make it a straightforward one."
          align="center"
          className="mx-auto"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="bg-white rounded-md border border-border-gray p-6">
              <div className="w-11 h-11 flex items-center justify-center rounded-sm bg-gold/10">
                <Icon className="w-5 h-5 text-gold" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="text-h3 text-charcoal mt-4">{title}</h3>
              <p className="text-body text-text-gray mt-2">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
