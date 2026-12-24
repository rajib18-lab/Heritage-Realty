import { Link } from 'react-router-dom'
import { BedDouble, Bath, Ruler } from 'lucide-react'
import Badge from '../common/Badge.jsx'
import Button from '../common/Button.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import { formatPrice } from '../../utils/formatPrice.js'

const STATUS_LABEL = {
  available: 'Available',
  sold: 'Sold',
  rented: 'Rented',
}

/**
 * Property summary card used in grids (homepage featured section,
 * properties listing page). Keeps information intentionally minimal
 * per CLAUDE.md section 9.
 */
function PropertyCard({ property }) {
  const {
    slug,
    title,
    location,
    city,
    bedrooms,
    bathrooms,
    area,
    images,
    status,
    listingType,
    propertyType,
  } = property

  const whatsappMessage = `Hi, I'm interested in the property: ${title} in ${location}. Please share more details.`

  return (
    <article className="group flex flex-col bg-white border border-border-gray rounded-md overflow-hidden">
      <Link to={`/properties/${slug}`} className="block relative overflow-hidden aspect-4/3">
        <img
          src={images[0]}
          alt={`${title} in ${location}, ${city}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge tone="gold">{listingType === 'rent' ? 'For Rent' : 'For Sale'}</Badge>
          <Badge tone="neutral">{STATUS_LABEL[status] ?? status}</Badge>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5">
        <Link to={`/properties/${slug}`}>
          <h3 className="text-h3 text-charcoal hover:text-gold transition-colors duration-200">
            {title}
          </h3>
        </Link>
        <p className="text-meta text-text-gray mt-1">
          {location}, {city} <span aria-hidden="true">·</span> <span className="capitalize">{propertyType}</span>
        </p>

        <p className="text-h3 text-charcoal mt-3">{formatPrice(property)}</p>

        <div className="flex items-center gap-4 mt-4 text-meta text-text-gray">
          {bedrooms > 0 && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4" aria-hidden="true" />
              {bedrooms} Bed
            </span>
          )}
          {bathrooms > 0 && (
            <span className="flex items-center gap-1.5">
              <Bath className="w-4 h-4" aria-hidden="true" />
              {bathrooms} Bath
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Ruler className="w-4 h-4" aria-hidden="true" />
            {area.value} {area.unit}
          </span>
        </div>

        <div className="flex items-center gap-3 mt-5 pt-5 border-t border-border-gray">
          <Button as={Link} to={`/properties/${slug}`} variant="secondary" size="sm" className="flex-1">
            View Details
          </Button>
          <WhatsAppButton
            message={whatsappMessage}
            label={`Enquire about ${title} on WhatsApp`}
            size="sm"
            iconOnly
          />
        </div>
      </div>
    </article>
  )
}

export default PropertyCard
