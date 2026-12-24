import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button.jsx'
import PageMeta from '../components/common/PageMeta.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function AdminLogin() {
  const { admin, loading, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (admin) return <Navigate to="/admin" replace />

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    setSubmitting(true)
    setError('')
    try {
      await login({ email: fields.get('email'), password: fields.get('password') })
      navigate(location.state?.from || '/admin', { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="min-h-[65vh] py-16 flex items-center justify-center px-4">
      <PageMeta title="Admin sign in" description="Sign in to manage Heritage Realty property listings and enquiries." />
      <div className="w-full max-w-md bg-white p-6 sm:p-8 border border-border-gray rounded-md">
        <p className="text-meta uppercase tracking-wide text-gold font-semibold">Heritage Realty</p>
        <h1 className="text-h2 mt-2">Administrator sign in</h1>
        <p className="text-body text-text-gray mt-2">This area is for authorized staff.</p>
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <label className="block text-sm font-medium">Email address
            <input name="email" type="email" autoComplete="username" required maxLength={254} className="mt-2 block w-full min-h-12 px-3 border border-border-gray rounded-sm bg-ivory" />
          </label>
          <label className="block text-sm font-medium">Password
            <input name="password" type="password" autoComplete="current-password" required maxLength={64} className="mt-2 block w-full min-h-12 px-3 border border-border-gray rounded-sm bg-ivory" />
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={submitting || loading}>{submitting ? 'Signing in…' : loading ? 'Checking session…' : 'Sign in'}</Button>
        </form>
        <Link to="/" className="inline-block text-sm text-text-gray hover:text-gold mt-6">Return to the website</Link>
      </div>
    </section>
  )
}

export default AdminLogin
