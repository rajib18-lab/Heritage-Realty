import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading.jsx'
import Button from '../common/Button.jsx'
import PropertyCard from '../property/PropertyCard.jsx'
import { useEffect, useState } from 'react'
import { getProperties } from '../../services/api.js'
import LoadingSkeleton from '../common/LoadingSkeleton.jsx'
import ErrorState from '../common/ErrorState.jsx'

/**
 * Featured Properties homepage section.
 * Reads the frontend seed data through the shared property data module.
 */
function FeaturedProperties() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    getProperties({ featured: 'true' })
      .then((properties) => { if (!cancelled) setFeatured(properties) })
      .catch((requestError) => { if (!cancelled) setError(requestError.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [retryKey])

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading
            eyebrow="Handpicked"
            title="Featured Properties"
            description="A selection of our current listings, chosen for their location, value and readiness to move."
          />
          <Button as={Link} to="/properties" variant="secondary" size="sm" className="shrink-0">
            View All Properties
          </Button>
        </div>

        {error ? (
          <ErrorState title="Featured properties are unavailable" description={error} onRetry={() => setRetryKey((key) => key + 1)} />
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-10" aria-label="Loading featured properties">
            <LoadingSkeleton count={3} className="aspect-4/3" />
          </div>
        ) : featured.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-10">
            {featured.map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        ) : (
          <p className="text-body text-text-gray mt-8">No featured properties are available right now. Browse all listings to explore current options.</p>
        )}
      </div>
    </section>
  )
}

export default FeaturedProperties
