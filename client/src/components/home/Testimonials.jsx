import { Compass, MessageSquareText, Route } from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'

const EXPECTATIONS = [
  { icon: MessageSquareText, title: 'A useful first conversation', body: 'Tell us your location, budget and priorities. We’ll help shape a focused property search.' },
  { icon: Compass, title: 'Options with local context', body: 'Compare listings and neighbourhoods with practical details to guide your next questions.' },
  { icon: Route, title: 'A clear way forward', body: 'When a property feels right, ask for more details or arrange a visit at a time that works for you.' },
]

/**
 * Explains the service experience without inventing client testimonials.
 */
function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What to expect"
          title="A clear, personal property search"
          description="From first enquiry to arranging a viewing, know what the next step looks like."
          align="center"
          className="mx-auto"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {EXPECTATIONS.map(({ icon: Icon, title, body }) => (
            <article key={title} className="bg-white rounded-md border border-border-gray p-6 lg:p-8">
              <Icon className="w-6 h-6 text-gold" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="text-h3 mt-5">{title}</h3>
              <p className="text-body text-text-gray mt-2">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
