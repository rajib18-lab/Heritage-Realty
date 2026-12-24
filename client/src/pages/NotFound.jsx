import { Link } from 'react-router-dom'
import Button from '../components/common/Button.jsx'
import PageMeta from '../components/common/PageMeta.jsx'

function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <PageMeta title="Page not found" description="The page you requested could not be found. Explore Heritage Realty properties in Kolkata." />
      <div className="text-center max-w-lg">
        <p className="text-meta uppercase tracking-wide text-gold font-semibold">404 · Page not found</p>
        <h1 className="text-h1 mt-3">This page has moved on.</h1>
        <p className="text-body text-text-gray mt-4">The link may be outdated. Head back to our current properties or return to the homepage.</p>
        <div className="flex flex-wrap gap-3 justify-center mt-7">
          <Button as={Link} to="/properties">Browse properties</Button>
          <Button as={Link} to="/" variant="secondary">Go home</Button>
        </div>
      </div>
    </section>
  )
}

export default NotFound
