import { SearchX } from 'lucide-react'

/**
 * Shown when a data-driven view has nothing to display
 * (e.g. no properties match the current filters).
 */
function EmptyState({
  title = 'Nothing to show yet',
  description = 'Try adjusting your filters or check back later.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      <SearchX className="w-10 h-10 text-text-gray mb-4" strokeWidth={1.5} aria-hidden="true" />
      <h3 className="text-h3 text-charcoal">{title}</h3>
      <p className="text-body text-text-gray mt-2 max-w-md">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export default EmptyState
