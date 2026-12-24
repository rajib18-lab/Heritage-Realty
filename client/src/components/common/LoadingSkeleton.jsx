/**
 * Generic pulsing placeholder block, used while data-driven UI
 * (e.g. property grids, details pages) is loading.
 * Respects prefers-reduced-motion via the global base styles in index.css.
 */
function LoadingSkeleton({ className = '', count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse rounded-md bg-beige ${className}`}
          aria-hidden="true"
        />
      ))}
    </>
  )
}

export default LoadingSkeleton
