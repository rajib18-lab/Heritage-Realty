import { Link } from 'react-router-dom'
import { ArrowUpRight, Building2, House, Map } from 'lucide-react'
import SectionHeading from '../common/SectionHeading.jsx'

const CATEGORIES = [
  { label: 'Apartments', type: 'apartment', icon: Building2, description: 'Well-planned homes in established and growing neighbourhoods.' },
  { label: 'Villas', type: 'villa', icon: House, description: 'More room to settle, entertain and make your own.' },
  { label: 'Plots', type: 'plot', icon: Map, description: 'Explore land options for your future plans.' },
  { label: 'Commercial', type: 'commercial', icon: Building2, description: 'Spaces to support your business and work.' },
]

function PropertyCategories() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Find your fit" title="Explore by property type" description="Start with the kind of space you need, then narrow the search to your preferred location and budget." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-10">
          {CATEGORIES.map(({ label, type, icon: Icon, description }) => (
            <Link key={type} to={`/properties?propertyType=${type}`} className="group p-6 border border-border-gray rounded-md hover:border-gold transition-colors min-h-48 flex flex-col">
              <div className="flex justify-between items-start">
                <Icon className="w-6 h-6 text-gold" strokeWidth={1.75} aria-hidden="true" />
                <ArrowUpRight className="w-4 h-4 text-text-gray group-hover:text-gold transition-colors" aria-hidden="true" />
              </div>
              <h3 className="text-h3 mt-6">{label}</h3>
              <p className="text-meta text-text-gray mt-2">{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PropertyCategories
