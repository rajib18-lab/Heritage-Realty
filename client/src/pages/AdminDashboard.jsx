import { useCallback, useEffect, useState } from 'react'
import { LogOut, Pencil, Plus, Trash2 } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import ErrorState from '../components/common/ErrorState.jsx'
import LoadingSkeleton from '../components/common/LoadingSkeleton.jsx'
import PageMeta from '../components/common/PageMeta.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import {
  deleteAdminProperty,
  getAdminEnquiries,
  getAdminProperties,
  updateAdminEnquiryStatus,
  saveAdminProperty,
} from '../services/api.js'

const EMPTY_PROPERTY = {
  title: '', slug: '', description: '', price: '', listingType: 'sale', propertyType: 'apartment',
  location: '', city: 'Kolkata', bedrooms: '2', bathrooms: '1', area: { value: '', unit: 'sqft' },
  images: '', amenities: '', status: 'available', featured: false, agent: { name: '', phone: '' },
}

function AdminDashboard() {
  const { admin, logout, changePassword } = useAuth()
  const [properties, setProperties] = useState([])
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editingId, setEditingId] = useState('')
  const [propertyForm, setPropertyForm] = useState(EMPTY_PROPERTY)
  const [savingProperty, setSavingProperty] = useState(false)
  const [passwordMessage, setPasswordMessage] = useState('')

  const loadDashboard = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [propertyData, enquiryData] = await Promise.all([getAdminProperties(), getAdminEnquiries()])
      setProperties(propertyData)
      setEnquiries(enquiryData)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadDashboard() }, [loadDashboard])

  function startNewProperty() {
    setEditingId('')
    setPropertyForm(EMPTY_PROPERTY)
    setNotice('')
  }

  function startEditing(property) {
    setEditingId(property.id)
    setPropertyForm({
      ...property,
      price: String(property.price),
      bedrooms: String(property.bedrooms),
      bathrooms: String(property.bathrooms),
      area: { value: String(property.area.value), unit: property.area.unit },
      images: property.images.join('\n'),
      amenities: property.amenities.join(', '),
    })
    setNotice('')
    document.getElementById('admin-property-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function handlePropertySubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const payload = {
      title: fields.get('title'),
      slug: fields.get('slug') || undefined,
      description: fields.get('description'),
      price: Number(fields.get('price')),
      listingType: fields.get('listingType'),
      propertyType: fields.get('propertyType'),
      location: fields.get('location'),
      city: fields.get('city'),
      bedrooms: Number(fields.get('bedrooms')),
      bathrooms: Number(fields.get('bathrooms')),
      area: { value: Number(fields.get('area')), unit: fields.get('areaUnit') },
      images: String(fields.get('images')).split('\n').map((item) => item.trim()).filter(Boolean),
      amenities: String(fields.get('amenities')).split(',').map((item) => item.trim()).filter(Boolean),
      status: fields.get('status'),
      featured: fields.get('featured') === 'on',
      agent: { name: fields.get('agentName'), phone: fields.get('agentPhone') },
    }

    setSavingProperty(true)
    setError('')
    setNotice('')
    try {
      await saveAdminProperty(payload, editingId)
      startNewProperty()
      setNotice(editingId ? 'Property updated.' : 'Property added.')
      await loadDashboard()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSavingProperty(false)
    }
  }

  async function handleDeleteProperty(property) {
    if (!window.confirm(`Delete “${property.title}”? This cannot be undone.`)) return
    setError('')
    setNotice('')
    try {
      await deleteAdminProperty(property.id)
      setNotice('Property deleted.')
      if (editingId === property.id) startNewProperty()
      await loadDashboard()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleEnquiryStatus(id, status) {
    setError('')
    try {
      const updated = await updateAdminEnquiryStatus(id, status)
      setEnquiries((current) => current.map((item) => (item._id === id ? updated : item)))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handlePasswordChange(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    setPasswordMessage('')
    try {
      await changePassword({ currentPassword: fields.get('currentPassword'), newPassword: fields.get('newPassword') })
      form.reset()
      setPasswordMessage('Password updated. Other sessions have been signed out.')
    } catch (requestError) {
      setPasswordMessage(requestError.message)
    }
  }

  return (
    <div className="bg-ivory min-h-screen py-10 lg:py-14">
      <PageMeta title="Admin dashboard" description="Manage Heritage Realty property listings and customer enquiries." />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-meta uppercase tracking-wide text-gold font-semibold">Administration</p>
            <h1 className="text-h1 mt-2">Property dashboard</h1>
            <p className="text-body text-text-gray mt-2">Signed in as {admin?.email}</p>
          </div>
          <Button type="button" variant="secondary" onClick={logout}><LogOut className="w-4 h-4" aria-hidden="true" /> Sign out</Button>
        </header>

        {error && <div className="mb-7"><ErrorState title="Admin request failed" description={error} onRetry={loadDashboard} /></div>}
        {notice && <p role="status" className="mb-6 p-3 border border-border-gray bg-white text-sm">{notice}</p>}

        <section className="mb-12" aria-labelledby="admin-properties-title">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
            <div><p className="text-meta uppercase tracking-wide text-gold font-semibold">Inventory</p><h2 id="admin-properties-title" className="text-h2 mt-1">Properties</h2></div>
            <Button type="button" onClick={startNewProperty}><Plus className="w-4 h-4" aria-hidden="true" /> Add property</Button>
          </div>
          {loading ? <LoadingSkeleton count={3} className="h-28 mb-3" /> : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {properties.map((property) => (
                <article key={property.id} className="bg-white border border-border-gray rounded-md p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div><h3 className="text-h3">{property.title}</h3><p className="text-meta text-text-gray mt-1">{property.location} · {property.status}</p></div>
                    <p className="text-sm font-semibold whitespace-nowrap">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(property.price)}</p>
                  </div>
                  <div className="flex gap-2 mt-5">
                    <Button type="button" variant="secondary" size="sm" onClick={() => startEditing(property)}><Pencil className="w-4 h-4" aria-hidden="true" /> Edit</Button>
                    <Button type="button" variant="secondary" size="sm" onClick={() => handleDeleteProperty(property)}><Trash2 className="w-4 h-4" aria-hidden="true" /> Delete</Button>
                  </div>
                </article>
              ))}
              {!properties.length && <p className="text-body text-text-gray">No properties yet. Add the first listing above.</p>}
            </div>
          )}
        </section>

        <section id="admin-property-form" className="scroll-mt-6 mb-14 bg-white border border-border-gray rounded-md p-5 sm:p-8" aria-labelledby="admin-property-form-title">
          <h2 id="admin-property-form-title" className="text-h2">{editingId ? 'Edit property' : 'Add a property'}</h2>
          <form onSubmit={handlePropertySubmit} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            <label className="text-sm font-medium">Title *<input name="title" required minLength={3} maxLength={160} value={propertyForm.title} onChange={(event) => setPropertyForm({ ...propertyForm, title: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">URL slug (optional)<input name="slug" maxLength={180} value={propertyForm.slug || ''} onChange={(event) => setPropertyForm({ ...propertyForm, slug: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Location *<input name="location" required value={propertyForm.location} onChange={(event) => setPropertyForm({ ...propertyForm, location: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">City *<input name="city" required value={propertyForm.city} onChange={(event) => setPropertyForm({ ...propertyForm, city: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Price (INR) *<input name="price" type="number" min="0" required value={propertyForm.price} onChange={(event) => setPropertyForm({ ...propertyForm, price: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Listing type *<select name="listingType" value={propertyForm.listingType} onChange={(event) => setPropertyForm({ ...propertyForm, listingType: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory"><option value="sale">For sale</option><option value="rent">For rent</option></select></label>
            <label className="text-sm font-medium">Property type *<select name="propertyType" value={propertyForm.propertyType} onChange={(event) => setPropertyForm({ ...propertyForm, propertyType: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory"><option value="apartment">Apartment</option><option value="villa">Villa</option><option value="plot">Plot</option><option value="commercial">Commercial</option></select></label>
            <label className="text-sm font-medium">Bedrooms<input name="bedrooms" type="number" min="0" max="50" required value={propertyForm.bedrooms} onChange={(event) => setPropertyForm({ ...propertyForm, bedrooms: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Bathrooms<input name="bathrooms" type="number" min="0" max="50" required value={propertyForm.bathrooms} onChange={(event) => setPropertyForm({ ...propertyForm, bathrooms: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Area *<input name="area" type="number" min="1" required value={propertyForm.area.value} onChange={(event) => setPropertyForm({ ...propertyForm, area: { ...propertyForm.area, value: event.target.value } })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Area unit *<input name="areaUnit" required value={propertyForm.area.unit} onChange={(event) => setPropertyForm({ ...propertyForm, area: { ...propertyForm.area, unit: event.target.value } })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Status<select name="status" value={propertyForm.status} onChange={(event) => setPropertyForm({ ...propertyForm, status: event.target.value })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory"><option value="available">Available</option><option value="sold">Sold</option><option value="rented">Rented</option></select></label>
            <label className="text-sm font-medium">Agent name *<input name="agentName" required value={propertyForm.agent.name} onChange={(event) => setPropertyForm({ ...propertyForm, agent: { ...propertyForm.agent, name: event.target.value } })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Agent phone *<input name="agentPhone" type="tel" required value={propertyForm.agent.phone} onChange={(event) => setPropertyForm({ ...propertyForm, agent: { ...propertyForm.agent, phone: event.target.value } })} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="sm:col-span-2 lg:col-span-3 text-sm font-medium">Description *<textarea name="description" required minLength={10} maxLength={5000} rows={4} value={propertyForm.description} onChange={(event) => setPropertyForm({ ...propertyForm, description: event.target.value })} className="mt-2 w-full px-3 py-2 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="sm:col-span-2 text-sm font-medium">Image URLs * <span className="font-normal text-text-gray">(one per line)</span><textarea name="images" required rows={3} value={propertyForm.images} onChange={(event) => setPropertyForm({ ...propertyForm, images: event.target.value })} className="mt-2 w-full px-3 py-2 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">Amenities <span className="font-normal text-text-gray">(comma separated)</span><textarea name="amenities" rows={3} value={propertyForm.amenities} onChange={(event) => setPropertyForm({ ...propertyForm, amenities: event.target.value })} className="mt-2 w-full px-3 py-2 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="flex items-center gap-3 text-sm font-medium"><input name="featured" type="checkbox" checked={propertyForm.featured} onChange={(event) => setPropertyForm({ ...propertyForm, featured: event.target.checked })} className="w-5 h-5 accent-gold" />Show on homepage</label>
            <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap gap-3">
              <Button type="submit" disabled={savingProperty}>{savingProperty ? 'Saving…' : editingId ? 'Save changes' : 'Create property'}</Button>
              {editingId && <Button type="button" variant="secondary" onClick={startNewProperty}>Cancel edit</Button>}
            </div>
          </form>
        </section>

        <section className="mb-14" aria-labelledby="admin-enquiries-title">
          <p className="text-meta uppercase tracking-wide text-gold font-semibold">Leads</p>
          <h2 id="admin-enquiries-title" className="text-h2 mt-1 mb-5">Customer enquiries</h2>
          {loading ? <LoadingSkeleton count={2} className="h-36 mb-3" /> : (
            <div className="space-y-4">
              {enquiries.map((enquiry) => (
                <article key={enquiry._id || enquiry.id} className="bg-white border border-border-gray rounded-md p-5 sm:p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-h3">{enquiry.name}</h3>
                      <p className="text-meta text-text-gray mt-1">{new Date(enquiry.createdAt).toLocaleString()} · {enquiry.interest || 'General enquiry'}</p>
                      <p className="text-sm mt-3 whitespace-pre-wrap">{enquiry.message}</p>
                      {enquiry.property && <p className="text-meta text-text-gray mt-2">Property: {enquiry.property}</p>}
                    </div>
                    <div className="flex flex-wrap md:justify-end gap-3 shrink-0">
                      <a className="text-sm underline" href={`tel:${enquiry.phone}`}>{enquiry.phone}</a>
                      {enquiry.email && <a className="text-sm underline" href={`mailto:${enquiry.email}`}>{enquiry.email}</a>}
                    </div>
                  </div>
                  <label className="inline-flex items-center gap-2 text-sm mt-5">Status
                    <select value={enquiry.status || 'new'} onChange={(event) => handleEnquiryStatus(enquiry._id, event.target.value)} className="min-h-10 px-3 border border-border-gray rounded-sm bg-ivory">
                      <option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option>
                    </select>
                  </label>
                </article>
              ))}
              {!enquiries.length && <p className="bg-white border border-border-gray p-6 text-body text-text-gray">No enquiries have arrived yet.</p>}
            </div>
          )}
        </section>

        <section className="bg-white border border-border-gray rounded-md p-5 sm:p-8" aria-labelledby="admin-password-title">
          <h2 id="admin-password-title" className="text-h2">Change password</h2>
          <p className="text-body text-text-gray mt-2">Use a unique passphrase with at least 15 characters.</p>
          <form onSubmit={handlePasswordChange} className="grid sm:grid-cols-2 gap-4 mt-5">
            <label className="text-sm font-medium">Current password<input name="currentPassword" type="password" autoComplete="current-password" required maxLength={64} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <label className="text-sm font-medium">New password<input name="newPassword" type="password" autoComplete="new-password" required minLength={15} maxLength={64} className="mt-2 w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory" /></label>
            <div className="sm:col-span-2 flex flex-wrap gap-4 items-center"><Button type="submit" variant="secondary">Update password</Button>{passwordMessage && <p role="status" className="text-sm text-text-gray">{passwordMessage}</p>}</div>
          </form>
        </section>
      </div>
    </div>
  )
}

export default AdminDashboard
