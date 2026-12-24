import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Phone,
} from 'lucide-react'
import Button from '../components/common/Button.jsx'
import WhatsAppButton from '../components/common/WhatsAppButton.jsx'
import Badge from '../components/common/Badge.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ErrorState from '../components/common/ErrorState.jsx'
import LoadingSkeleton from '../components/common/LoadingSkeleton.jsx'
import PageMeta from '../components/common/PageMeta.jsx'
import { formatPrice } from '../utils/formatPrice.js'
import PropertyEnquiryForm from '../components/forms/PropertyEnquiryForm.jsx'
import { getPropertyBySlug } from '../services/api.js'

/**
 * Property details page.
 * Displays complete property information with:
 * - Full-screen image gallery
 * - Property metadata (bedrooms, bathrooms, area, price)
 * - Description, amenities, key features
 * - Agent contact info
 * - Enquiry CTAs
 * Per CLAUDE.md section 10.
 */
function PropertyDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setCurrentImageIndex(0)
    getPropertyBySlug(slug)
      .then((item) => { if (!cancelled) setProperty(item) })
      .catch((requestError) => { if (!cancelled) setError(requestError) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [slug, retryKey])

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"><PageMeta title="Loading property" description="Loading property details from Heritage Realty." /><LoadingSkeleton className="aspect-video max-h-96" /><LoadingSkeleton className="h-12 max-w-xl mt-8" /></div>
  }

  if (error?.status !== 404 && error) {
    return <div className="min-h-[60vh] flex items-center justify-center px-4"><ErrorState title="Could not load this property" description={error.message} onRetry={() => setRetryKey((key) => key + 1)} /></div>
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <PageMeta title="Property not found" description="This property listing could not be found. Browse current homes and spaces in Kolkata." />
        <EmptyState
          title="Property not found"
          description="The property you're looking for doesn't exist or has been removed."
          action={
            <Button variant="primary" onClick={() => navigate('/properties')}>
              Back to Properties
            </Button>
          }
        />
      </div>
    )
  }

  const {
    title,
    price,
    listingType,
    location,
    city,
    bedrooms,
    bathrooms,
    area,
    description,
    images,
    amenities,
    status,
    propertyType,
    agent,
  } = property

  const previousImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const whatsappMessage = `Hi, I'm interested in ${title} (ID: ${property.id}) in ${location}, ${city}. Please share more details. ${window.location.href}`
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location}, ${city}`)}`

  return (
    <div className="min-h-screen bg-white">
      <PageMeta title={title} description={`${title} in ${location}, ${city}. View property details, price, features and arrange a visit with Heritage Realty.`} image={images[0]} />
      {/* Image Gallery Section */}
      <section className="relative w-full bg-charcoal">
        <div className="aspect-video max-h-96 sm:max-h-150 lg:max-h-175 bg-charcoal overflow-hidden relative">
          {/* Main Image */}
          <img
            src={images[currentImageIndex]}
            alt={`${title} - Image ${currentImageIndex + 1}`}
            loading={currentImageIndex === 0 ? 'eager' : 'lazy'}
            className="w-full h-full object-cover"
          />

          {/* Image Counter */}
          <div className="absolute top-4 right-4 bg-charcoal/80 backdrop-blur-sm text-white px-3 py-1 rounded-sm text-sm">
            {currentImageIndex + 1} / {images.length}
          </div>

          {/* Navigation Buttons */}
          {images.length > 1 && (
            <>
              <button
                onClick={previousImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-charcoal p-2 rounded-full transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-charcoal p-2 rounded-full transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-charcoal/60 to-transparent p-4 flex gap-2 overflow-x-auto">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`h-14 w-20 rounded-sm shrink-0 overflow-hidden border-2 transition-all ${
                    idx === currentImageIndex ? 'border-gold' : 'border-white/30'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <button
          onClick={() => navigate('/properties')}
          className="flex items-center gap-2 text-charcoal hover:text-gold transition-colors text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Properties
        </button>
      </div>

      {/* Main Content */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Column: Property Info */}
            <div className="lg:col-span-2">
              {/* Header */}
              <div className="mb-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-h1 text-charcoal">{title}</h1>
                    <p className="text-lg text-text-gray mt-2 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-gold" />
                      {location}, {city}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Badge tone="gold">
                      {listingType === 'rent' ? 'For Rent' : 'For Sale'}
                    </Badge>
                    <Badge tone="neutral">{propertyType}</Badge>
                  </div>
                </div>
              </div>

              {/* Price & Key Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-8 border-b border-border-gray">
                <div>
                  <p className="text-meta text-text-gray mb-1">Price</p>
                  <p className="text-2xl font-semibold text-charcoal">
                    {formatPrice(property)}
                  </p>
                  <div className="flex flex-wrap gap-3 mt-5">
                    <WhatsAppButton message={whatsappMessage} label="Ask about this property on WhatsApp" size="sm" />
                    <Button as="a" href={`tel:${agent.phone}`} variant="secondary" size="sm"><Phone className="w-4 h-4" aria-hidden="true" /> Call agent</Button>
                  </div>
                </div>
                {bedrooms > 0 && (
                  <div>
                    <p className="text-meta text-text-gray mb-2">Bedrooms</p>
                    <div className="flex items-center gap-2">
                      <BedDouble className="w-5 h-5 text-gold" />
                      <p className="text-xl font-semibold text-charcoal">{bedrooms}</p>
                    </div>
                  </div>
                )}
                {bathrooms > 0 && (
                  <div>
                    <p className="text-meta text-text-gray mb-2">Bathrooms</p>
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-gold" />
                      <p className="text-xl font-semibold text-charcoal">{bathrooms}</p>
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-meta text-text-gray mb-2">Area</p>
                  <div className="flex items-center gap-2">
                    <Ruler className="w-5 h-5 text-gold" />
                    <p className="text-xl font-semibold text-charcoal">
                      {area.value} {area.unit}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="py-8 border-b border-border-gray">
                <h2 className="text-h2 text-charcoal mb-4">About this property</h2>
                <p className="text-body text-text-gray leading-relaxed">{description}</p>
              </div>

              {/* Amenities */}
              {amenities && amenities.length > 0 && (
                <div className="py-8">
                  <h2 className="text-h2 text-charcoal mb-4">Amenities & Features</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {amenities.map((amenity, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 bg-beige rounded-md"
                      >
                        <div className="w-2 h-2 rounded-full bg-gold" />
                        <span className="text-body text-charcoal">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="py-8 border-t border-border-gray">
                <h2 className="text-h2 text-charcoal mb-3">Location</h2>
                <p className="text-body text-text-gray mb-4">{location}, {city}. Contact us to confirm the exact address and arrange a viewing.</p>
                <Button as="a" href={mapUrl} target="_blank" rel="noopener noreferrer" variant="secondary" size="sm">
                  <MapPin className="w-4 h-4" aria-hidden="true" /> Open area in Maps
                </Button>
              </div>

              <div className="py-8 border-t border-border-gray" id="enquiry">
                <h2 className="text-h2 text-charcoal">Ask about this property</h2>
                <p className="text-body text-text-gray mt-2">Send a few details and we’ll help with availability, more information or a visit.</p>
                <PropertyEnquiryForm property={property} />
              </div>
            </div>

            {/* Right Column: Agent Info & CTAs */}
            <div className="lg:col-span-1">
              {/* Agent Card */}
              <div className="bg-beige rounded-md border border-border-gray p-6 mb-6 sticky top-24">
                <h3 className="text-h3 text-charcoal mb-4">Property Agent</h3>
                <div className="mb-6">
                  <p className="text-body font-semibold text-charcoal">{agent.name}</p>
                  <p className="text-meta text-text-gray mt-1">Real Estate Consultant</p>
                </div>

                {/* Contact CTAs */}
                <div className="flex flex-col gap-3">
                  <WhatsAppButton
                    message={whatsappMessage}
                    label="Chat on WhatsApp"
                    size="md"
                    variant="primary"
                  />
                  <Button
                    as="a"
                    href={`tel:${agent.phone}`}
                    variant="secondary"
                    size="md"
                    className="flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    Call Agent
                  </Button>
                </div>

                {/* Enquiry Form Link */}
                <div className="mt-6 pt-6 border-t border-border-gray">
                  <p className="text-meta text-text-gray mb-3">Schedule a site visit</p>
                  <Button
                    as="a"
                    href={`/contact?property=${encodeURIComponent(slug)}&interest=Schedule%20a%20site%20visit`}
                    variant="primary"
                    size="sm"
                    className="w-full"
                  >
                    Enquire Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PropertyDetails
