import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import Button from '../common/Button.jsx'

const PROPERTY_TYPES = [
  ['apartment', 'Apartment'],
  ['villa', 'Villa'],
  ['plot', 'Plot'],
  ['commercial', 'Commercial'],
]

const BUDGET_RANGES = {
  sale: [
    { value: '0-5000000', label: 'Up to ₹50L' },
    { value: '5000000-10000000', label: '₹50L – ₹1Cr' },
    { value: '10000000-20000000', label: '₹1Cr – ₹2Cr' },
    { value: '20000000-', label: '₹2Cr+' },
  ],
  rent: [
    { value: '0-25000', label: 'Up to ₹25,000/mo' },
    { value: '25000-50000', label: '₹25,000 – ₹50,000/mo' },
    { value: '50000-', label: '₹50,000+/mo' },
  ],
}

function PropertySearchBar() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('sale')
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [budget, setBudget] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const params = new URLSearchParams({ listingType: mode })
    if (location.trim()) params.set('location', location.trim())
    if (propertyType) params.set('propertyType', propertyType)
    if (budget) {
      const [min, max] = budget.split('-')
      if (min && min !== '0') params.set('minPrice', min)
      if (max) params.set('maxPrice', max)
    }
    navigate(`/properties?${params.toString()}`)
  }

  return (
    <div className="bg-white rounded-md border border-border-gray shadow-sm p-4 sm:p-5">
      <div className="inline-flex rounded-sm border border-border-gray p-1 mb-4" aria-label="Listing type">
        {[
          ['sale', 'Buy'],
          ['rent', 'Rent'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => { setMode(value); setBudget('') }}
            aria-pressed={mode === value}
            className={`min-w-20 min-h-10 px-5 py-2 text-sm font-medium rounded-sm transition-colors ${mode === value ? 'bg-charcoal text-white' : 'text-charcoal hover:bg-beige'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <form className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-1.5">
          <span className="text-meta text-text-gray">Location</span>
          <input
            type="search"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="e.g. New Town"
            className="w-full min-h-11 rounded-sm border border-border-gray px-3 py-2.5 text-sm text-charcoal placeholder:text-text-gray/70"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-meta text-text-gray">Property type</span>
          <select value={propertyType} onChange={(event) => setPropertyType(event.target.value)} className="w-full min-h-11 rounded-sm border border-border-gray px-3 py-2.5 text-sm text-charcoal">
            <option value="">Any type</option>
            {PROPERTY_TYPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-meta text-text-gray">Maximum budget</span>
          <select value={budget} onChange={(event) => setBudget(event.target.value)} className="w-full min-h-11 rounded-sm border border-border-gray px-3 py-2.5 text-sm text-charcoal">
            <option value="">Any budget</option>
            {BUDGET_RANGES[mode].map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>

        <Button type="submit" variant="primary" className="min-h-11 justify-center self-end">
          <Search className="w-4 h-4" aria-hidden="true" /> Search properties
        </Button>
      </form>
    </div>
  )
}

export default PropertySearchBar
