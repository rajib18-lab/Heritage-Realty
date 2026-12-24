import { useState } from 'react'
import Button from '../common/Button.jsx'
import { SITE_CONFIG } from '../../config/site.js'
import { submitEnquiry } from '../../services/api.js'

function PropertyEnquiryForm({ property }) {
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    setSubmitting(true)
    setStatus({ type: '', message: '' })
    try {
      await submitEnquiry({
        name: fields.get('name'),
        phone: fields.get('phone'),
        email: fields.get('email'),
        interest: 'Property enquiry',
        property: property.slug,
        message: fields.get('message'),
        source: 'property_detail',
      })
      setStatus({ type: 'success', message: 'Thanks. Your enquiry has been sent to our team.' })
      form.reset()
    } catch (error) {
      setStatus({ type: 'error', message: `${error.message} You can email us at ${SITE_CONFIG.email}.` })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 grid sm:grid-cols-2 gap-4 max-w-3xl">
      <label className="text-sm font-medium">Your name *
        <input name="name" type="text" autoComplete="name" required maxLength={100} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal" />
      </label>
      <label className="text-sm font-medium">Phone number *
        <input name="phone" type="tel" autoComplete="tel" required maxLength={30} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal" />
      </label>
      <label className="text-sm font-medium sm:col-span-2">Email <span className="font-normal text-text-gray">(optional)</span>
        <input name="email" type="email" autoComplete="email" maxLength={150} className="mt-2 block w-full min-h-11 px-3 border border-border-gray rounded-sm bg-ivory font-normal" />
      </label>
      <label className="text-sm font-medium sm:col-span-2">Message *
        <textarea name="message" required maxLength={1500} rows={3} defaultValue={`I’m interested in ${property.title}. Please share more details and let me know when I can visit.`} className="mt-2 block w-full px-3 py-3 border border-border-gray rounded-sm bg-ivory font-normal resize-y" />
      </label>
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3">
        <Button type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send property enquiry'}</Button>
        {status.message && <p role={status.type === 'error' ? 'alert' : 'status'} className={`text-sm ${status.type === 'error' ? 'text-red-700' : 'text-text-gray'}`}>{status.message} {status.type === 'error' && <a className="underline" href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`Property enquiry: ${property.title}`)}`}>Email us</a>}</p>}
      </div>
    </form>
  )
}

export default PropertyEnquiryForm
