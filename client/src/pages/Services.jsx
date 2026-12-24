import { Link } from 'react-router-dom'
import { ArrowRight, Building2, KeyRound, Search, TrendingUp } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import PageMeta from '../components/common/PageMeta.jsx'

const SERVICES = [
  {
    icon: KeyRound,
    number: '01',
    title: 'Buy a home',
    description: 'Find a home that fits your budget, preferred location and everyday needs. We help shortlist options, arrange viewings and understand the next steps.',
    action: 'Discuss buying a home',
    interest: 'Buying a home',
  },
  {
    icon: Search,
    number: '02',
    title: 'Rent a property',
    description: 'Explore rental homes and spaces around Kolkata with help comparing location, layout, monthly cost and move-in requirements.',
    action: 'Discuss renting',
    interest: 'Renting a property',
  },
  {
    icon: Building2,
    number: '03',
    title: 'Commercial property',
    description: 'Shortlist office, retail and other commercial spaces around your business priorities, location and practical requirements.',
    action: 'Discuss commercial space',
    interest: 'Commercial property',
  },
  {
    icon: TrendingUp,
    number: '04',
    title: 'Property investment',
    description: 'Explore residential and commercial opportunities with a clear view of the location, property details and questions to consider before you decide.',
    action: 'Discuss an investment',
    interest: 'Property investment',
  },
]

const STEPS = [
  ['01', 'Tell us your priorities', 'Share your budget, preferred locations, timeline and the kind of property you have in mind.'],
  ['02', 'Review a focused shortlist', 'We’ll help you explore relevant options and answer questions before arranging a visit.'],
  ['03', 'Plan your next steps', 'After a viewing, we can help coordinate follow-up conversations and outline what to clarify next.'],
]

function Services() {
  return (
    <>
      <PageMeta title="Property services in Kolkata" description="Explore Heritage Realty services for buying, renting, commercial property and investment in Kolkata." />
      <section className="bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <p className="text-meta font-semibold uppercase tracking-wide text-gold">Our services</p>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-end mt-4">
            <h1 className="text-h1 text-charcoal">Practical guidance for your next property move.</h1>
            <p className="text-body text-text-gray max-w-xl">Whether you’re looking for a home, a rental or a commercial space, we help you make sense of your options across Kolkata and nearby growth corridors.</p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="How we can help" title="Property support shaped around your plans" description="Start with the service that best describes what you need. We’ll take it from there, one clear step at a time." />
          <div className="grid sm:grid-cols-2 gap-5 lg:gap-7 mt-10">
            {SERVICES.map(({ icon: Icon, number, title, description, action, interest }) => (
              <article key={number} className="flex flex-col p-6 lg:p-8 bg-white border border-border-gray rounded-md">
                <div className="flex items-center justify-between">
                  <Icon className="w-6 h-6 text-gold" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-meta text-text-gray">{number}</span>
                </div>
                <h2 className="text-h3 mt-6">{title}</h2>
                <p className="text-body text-text-gray mt-2 flex-1">{description}</p>
                <Link to={`/contact?interest=${encodeURIComponent(interest)}`} className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal hover:text-gold transition-colors mt-6">
                  {action} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="A clear process" title="From first chat to property visit" align="center" className="mx-auto" />
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {STEPS.map(([number, title, description]) => (
              <div key={number} className="border-t-2 border-gold pt-5">
                <span className="text-meta text-gold font-semibold">{number}</span>
                <h3 className="text-h3 mt-2">{title}</h3>
                <p className="text-body text-text-gray mt-2">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-charcoal rounded-md p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-meta uppercase tracking-wide text-gold font-semibold">Let’s find the right next step</p>
            <h2 className="text-h2 text-white mt-2">Tell us what you need from a property.</h2>
            <p className="text-body text-white/70 mt-3">Share a few details and our team will help you get started.</p>
          </div>
          <Button as={Link} to="/contact" variant="gold" size="lg">Contact our team <ArrowRight className="w-4 h-4" aria-hidden="true" /></Button>
        </div>
      </section>
    </>
  )
}

export default Services
