import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SectionHeading from '../components/common/SectionHeading.jsx'
import PageMeta from '../components/common/PageMeta.jsx'
import PropertyCard from '../components/property/PropertyCard.jsx'
import Button from '../components/common/Button.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { getProperties } from '../services/api.js'
import LoadingSkeleton from '../components/common/LoadingSkeleton.jsx'
import ErrorState from '../components/common/ErrorState.jsx'

const PRICE_RANGES = {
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

function Properties() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)
  const query = searchParams.get('q') || ''
  const location = searchParams.get('location') || ''
  const propertyType = searchParams.get('propertyType') || ''
  const listingType = searchParams.get('listingType') || ''
  const minPrice = searchParams.get('minPrice') || ''
  const maxPrice = searchParams.get('maxPrice') || ''
  const bedrooms = searchParams.get('bedrooms') || ''
  const sort = searchParams.get('sort') || 'newest'
  const selectedPrice = `${minPrice || '0'}-${maxPrice}`

  function updateFilter(key, value) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(key, value)
      else next.delete(key)
      if (key === 'listingType') {
        next.delete('minPrice')
        next.delete('maxPrice')
      }
      return next
    }, { replace: true })
  }

  function updatePrice(value) {
    const [min, max] = value.split('-')
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (min && min !== '0') next.set('minPrice', min)
      else next.delete('minPrice')
      if (max) next.set('maxPrice', max)
      else next.delete('maxPrice')
      return next
    }, { replace: true })
  }

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    getProperties(new URLSearchParams(searchParams))
      .then((properties) => { if (!cancelled) setFiltered(properties) })
      .catch((requestError) => { if (!cancelled) setError(requestError.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [searchParams, retryKey])

  const hasFilters = [...searchParams.keys()].length > 0

  return (
    <div className="min-h-screen">
      <PageMeta title="Properties in Kolkata" description="Browse homes, rentals, plots and commercial properties across Kolkata. Filter by location, budget and property type." />
      <section className="py-12 lg:py-16 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Find your next property" title="Properties in Kolkata" description="Explore selected homes and commercial spaces across Kolkata and nearby neighbourhoods." />
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-5 bg-white border border-border-gray rounded-md">
            <label className="text-sm font-medium">Search
              <input type="search" value={query} onChange={(event) => updateFilter('q', event.target.value)} placeholder="Name, type or area" className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal" />
            </label>
            <label className="text-sm font-medium">Location
              <input type="search" value={location} onChange={(event) => updateFilter('location', event.target.value)} placeholder="e.g. New Town" className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal" />
            </label>
            <label className="text-sm font-medium">Buy or rent
              <select value={listingType} onChange={(event) => updateFilter('listingType', event.target.value)} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal">
                <option value="">Buy or rent</option><option value="sale">Buy</option><option value="rent">Rent</option>
              </select>
            </label>
            <label className="text-sm font-medium">Property type
              <select value={propertyType} onChange={(event) => updateFilter('propertyType', event.target.value)} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal">
                <option value="">Any type</option><option value="apartment">Apartment</option><option value="villa">Villa</option><option value="plot">Plot</option><option value="commercial">Commercial</option>
              </select>
            </label>
            <label className="text-sm font-medium">Budget
              <select value={selectedPrice} onChange={(event) => updatePrice(event.target.value)} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal">
                <option value="0-">Any budget</option>
                {(PRICE_RANGES[listingType] || PRICE_RANGES.sale).map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label className="text-sm font-medium">Bedrooms
              <select value={bedrooms} onChange={(event) => updateFilter('bedrooms', event.target.value)} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal">
                <option value="">Any</option><option value="1">1 bedroom</option><option value="2">2 bedrooms</option><option value="3">3 bedrooms</option><option value="4">4+ bedrooms</option>
              </select>
            </label>
            <label className="text-sm font-medium">Sort by
              <select value={sort} onChange={(event) => updateFilter('sort', event.target.value)} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal">
                <option value="newest">Recently added</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
              </select>
            </label>
            {hasFilters && <div className="flex items-end"><Button type="button" variant="secondary" size="sm" className="min-h-11 w-full sm:w-auto" onClick={() => setSearchParams({})}>Clear filters</Button></div>}
          </div>

          <div className="flex items-center justify-between gap-4 mt-8 mb-5" aria-live="polite">
            <p className="text-sm text-text-gray">{loading ? 'Loading properties…' : `${filtered.length} ${filtered.length === 1 ? 'property' : 'properties'} found`}</p>
            {hasFilters && <button type="button" onClick={() => setSearchParams({})} className="text-sm text-charcoal underline underline-offset-4 hover:text-gold">Reset search</button>}
          </div>

          {error ? (
            <ErrorState title="Could not load properties" description={error} onRetry={() => setRetryKey((key) => key + 1)} />
          ) : loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" aria-label="Loading properties">
              <LoadingSkeleton count={6} className="aspect-4/3" />
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState title="No properties match those filters" description="Try another location, budget or property type to see more options." action={<Button type="button" variant="secondary" onClick={() => setSearchParams({})}>Clear all filters</Button>} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((property) => <PropertyCard key={property.id} property={property} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Properties
