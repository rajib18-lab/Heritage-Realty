import { useEffect, useState } from 'react'
import SectionHeading from '../common/SectionHeading.jsx'
import LocationCard from '../property/LocationCard.jsx'
import LoadingSkeleton from '../common/LoadingSkeleton.jsx'
import ErrorState from '../common/ErrorState.jsx'
import { getLocations } from '../../services/api.js'
import knownLocations from '../../data/locations.js'

/**
 * Featured Locations homepage section — real Kolkata-area localities,
 * per CLAUDE.md instruction (no placeholder foreign cities).
 */
function FeaturedLocations() {
  const [locations, setLocations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    getLocations()
      .then((names) => {
        const enriched = names.map((name) => {
          const match = knownLocations.find((location) =>
            name.toLowerCase().includes(location.name.toLowerCase()) || location.name.toLowerCase().includes(name.toLowerCase()),
          )
          return {
            id: name,
            name,
            city: 'Kolkata',
            image: match?.image || knownLocations[0]?.image,
          }
        })
        if (!cancelled) setLocations(enriched)
      })
      .catch((requestError) => { if (!cancelled) setError(requestError.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [retryKey])

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore"
          title="Featured Locations"
          description="The neighbourhoods our clients ask about most, from established addresses to fast-growing suburbs."
        />

        {error ? (
          <ErrorState title="Locations are unavailable" description={error} onRetry={() => setRetryKey((key) => key + 1)} />
        ) : loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-10" aria-label="Loading locations">
            <LoadingSkeleton count={4} className="aspect-[3/4]" />
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-10">
            {locations.map((location) => <LocationCard key={location.id} location={location} />)}
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedLocations
