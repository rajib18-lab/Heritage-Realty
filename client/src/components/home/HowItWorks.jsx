import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'

const STEPS = [
  ['01', 'Share what matters', 'Tell us about the location, budget, timing and type of property you have in mind.'],
  ['02', 'Explore relevant options', 'Review property details, ask questions and compare the options that suit your priorities.'],
  ['03', 'Arrange a viewing', 'When you’re ready, contact our team to discuss availability and plan a site visit.'],
]

function HowItWorks() {
  return (
    <section className="py-16 lg:py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-16">
          <SectionHeading eyebrow="A simple process" title="Take the next step at your pace." description="Property decisions take time. We help make the search and viewing process easier to navigate." />
          <div className="space-y-7">
            {STEPS.map(([number, title, description]) => (
              <div key={number} className="flex gap-5 border-b border-border-gray pb-6 last:border-0">
                <span className="font-heading text-2xl text-gold">{number}</span>
                <div><h3 className="text-h3">{title}</h3><p className="text-body text-text-gray mt-2">{description}</p></div>
              </div>
            ))}
            <Link to="/contact" className="inline-flex items-center gap-2 font-medium text-charcoal hover:text-gold">Talk to our team <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
