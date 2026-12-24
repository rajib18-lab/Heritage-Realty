import { Link } from 'react-router-dom'

/**
 * Small image card representing a locality, used on the homepage
 * Featured Locations section. Links through to the properties page
 * pre-scoped to that location.
 */
function LocationCard({ location }) {
  const { name, city, image } = location

  return (
    <Link
      to={`/properties?location=${encodeURIComponent(name)}`}
      className="group relative block rounded-md overflow-hidden aspect-[3/4]"
    >
      <img
        src={image}
        alt={`${name}, ${city}`}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-heading text-lg text-white font-semibold">{name}</h3>
        <p className="text-meta text-white/80 mt-1">Explore properties</p>
      </div>
    </Link>
  )
}

export default LocationCard
