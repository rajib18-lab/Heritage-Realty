import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Handshake, ShieldCheck } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import PageMeta from '../components/common/PageMeta.jsx'

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Local knowledge',
    description: 'We help you compare neighbourhoods across Kolkata, from New Town and Rajarhat to Salt Lake and beyond.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear information',
    description: 'We explain the details that matter, flag questions to resolve, and help you make an informed decision.',
  },
  {
    icon: Handshake,
    title: 'One-to-one guidance',
    description: 'A dedicated point of contact keeps your search, viewings and next steps organised around your needs.',
  },
]

function About() {
  return (
    <>
      <PageMeta title="About us" description="Meet Heritage Realty, a Kolkata property consultancy helping people explore homes, rentals and commercial properties with personal guidance." />
      <section className="bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <p className="text-meta font-semibold uppercase tracking-wide text-gold">About Heritage Realty</p>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-end mt-4">
            <h1 className="text-h1 text-charcoal">A more thoughtful way to find your place in Kolkata.</h1>
            <p className="text-body text-text-gray max-w-xl lg:pb-1">
              Property decisions deserve more than a listing and a phone number. Heritage Realty is a local property consultancy helping people buy, rent and explore real estate across Kolkata and its growing suburbs—with practical advice and personal support at every step.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative min-h-72 sm:min-h-96 overflow-hidden rounded-md">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
              alt="Bright, thoughtfully designed home interior"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Our approach" title="Good property advice starts with listening." />
            <p className="text-body text-text-gray mt-5">
              Every search has its own priorities—budget, commute, space, timing or long-term plans. We start by understanding yours, then help you explore suitable homes and commercial spaces with straightforward information and useful local context.
            </p>
            <p className="text-body text-text-gray mt-4">
              From the first conversation to arranging a visit and discussing next steps, our role is to make the process clearer and easier to navigate. You stay in control of every decision.
            </p>
            <Button as={Link} to="/contact" className="mt-7">
              Talk with our team <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What guides us" title="A property journey built around you" description="The service is personal, the information is clear, and the next step is always yours to choose." align="center" className="mx-auto" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7 mt-12">
            {PRINCIPLES.map(({ icon: Icon, title, description }) => (
              <article key={title} className="p-6 lg:p-8 border border-border-gray rounded-md">
                <Icon className="w-6 h-6 text-gold" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="text-h3 mt-5">{title}</h2>
                <p className="text-body text-text-gray mt-2">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-meta uppercase tracking-wide text-gold font-semibold">Start with a conversation</p>
            <h2 className="text-h2 mt-2">Tell us what you’re looking for.</h2>
          </div>
          <Button as={Link} to="/properties" variant="secondary">Explore properties <ArrowRight className="w-4 h-4" aria-hidden="true" /></Button>
        </div>
      </section>
    </>
  )
}

export default About
