import { AlertTriangle } from 'lucide-react'
import Button from './Button.jsx'

/**
 * Shown when a data-driven view fails to load
 * (e.g. property fetch or enquiry submission fails).
 */
function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this content. Please try again.',
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      <AlertTriangle className="w-10 h-10 text-charcoal mb-4" strokeWidth={1.5} aria-hidden="true" />
      <h3 className="text-h3 text-charcoal">{title}</h3>
      <p className="text-body text-text-gray mt-2 max-w-md">{description}</p>
      {onRetry && (
        <div className="mt-6">
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}
    </div>
  )
}

export default ErrorState
