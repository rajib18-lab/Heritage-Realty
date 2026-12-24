import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import Button from '../components/common/Button.jsx'
import SectionHeading from '../components/common/SectionHeading.jsx'
import WhatsAppButton from '../components/common/WhatsAppButton.jsx'
import PageMeta from '../components/common/PageMeta.jsx'
import { SITE_CONFIG } from '../config/site.js'
import { getAllProperties } from '../data/properties.js'
import { submitEnquiry } from '../services/api.js'

const CONTACT_EMAIL = SITE_CONFIG.email
const CONTACT_PHONE = SITE_CONFIG.phone

function Contact() {
  const [searchParams] = useSearchParams()
  const [interest, setInterest] = useState(searchParams.get('interest') || '')
  const [submission, setSubmission] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const requestedProperty = getAllProperties().find((property) => property.slug === searchParams.get('property'))

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    setSubmitting(true)
    setSubmission({ type: '', message: '' })
    try {
      await submitEnquiry({
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        interest,
        property: requestedProperty?.slug || searchParams.get('property') || '',
        message: formData.get('message'),
        source: 'contact',
      })
      setSubmission({ type: 'success', message: 'Thanks. Your enquiry has been received.' })
      form.reset()
      setInterest('')
    } catch (error) {
      setSubmission({ type: 'error', message: `${error.message} You can email us directly instead.` })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageMeta title="Contact us" description="Contact Heritage Realty in Kolkata to ask about a property, request details or arrange a site visit." />
      <section className="bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <p className="text-meta font-semibold uppercase tracking-wide text-gold">Contact Heritage Realty</p>
          <h1 className="text-h1 text-charcoal max-w-3xl mt-4">Let’s talk about the property you have in mind.</h1>
          <p className="text-body text-text-gray max-w-2xl mt-5">Tell us what you’re looking for in Kolkata. Ask a question, request property details or arrange a site visit with our team.</p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20 items-start">
          <aside>
            <SectionHeading eyebrow="Get in touch" title="A local team, ready to help." description="Choose whichever way is easiest for you. We can help with property enquiries, viewings and general questions." />
            <div className="mt-8 space-y-6">
              <a href={`tel:${CONTACT_PHONE}`} className="flex items-start gap-4 group">
                <span className="w-11 h-11 flex items-center justify-center bg-white border border-border-gray rounded-sm text-gold"><Phone className="w-5 h-5" aria-hidden="true" /></span>
                <span><span className="block text-sm text-text-gray">Call us</span><span className="block font-medium mt-1 group-hover:text-gold transition-colors">+91 98765 43210</span></span>
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-start gap-4 group">
                <span className="w-11 h-11 flex items-center justify-center bg-white border border-border-gray rounded-sm text-gold"><Mail className="w-5 h-5" aria-hidden="true" /></span>
                <span><span className="block text-sm text-text-gray">Email</span><span className="block font-medium mt-1 group-hover:text-gold transition-colors">{CONTACT_EMAIL}</span></span>
              </a>
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 flex items-center justify-center bg-white border border-border-gray rounded-sm text-gold"><MapPin className="w-5 h-5" aria-hidden="true" /></span>
                <span><span className="block text-sm text-text-gray">Find us</span><span className="block font-medium mt-1">{SITE_CONFIG.address}</span></span>
              </div>
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 flex items-center justify-center bg-white border border-border-gray rounded-sm text-gold"><Clock3 className="w-5 h-5" aria-hidden="true" /></span>
                <span><span className="block text-sm text-text-gray">Property visits</span><span className="block font-medium mt-1">By appointment across Kolkata</span></span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <WhatsAppButton label="Message us on WhatsApp" />
              <Button as="a" href={`tel:${CONTACT_PHONE}`} variant="secondary">Call our team</Button>
            </div>
          </aside>

          <div className="bg-white border border-border-gray rounded-md p-6 sm:p-8 lg:p-10">
            <h2 className="text-h2">Send an enquiry</h2>
            <p className="text-body text-text-gray mt-2">Fields marked with * are required. Our team will follow up using the contact details you provide.</p>
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-2">Your name *</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={100} className="w-full min-h-12 px-3 border border-border-gray rounded-sm bg-ivory focus:border-gold focus:outline-none" placeholder="Name" />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium mb-2">Phone number *</label>
                  <input id="contact-phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} className="w-full min-h-12 px-3 border border-border-gray rounded-sm bg-ivory focus:border-gold focus:outline-none" placeholder="Your phone number" />
                </div>
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium mb-2">Email address <span className="font-normal text-text-gray">(optional)</span></label>
                <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={150} className="w-full min-h-12 px-3 border border-border-gray rounded-sm bg-ivory focus:border-gold focus:outline-none" placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="contact-interest" className="block text-sm font-medium mb-2">I’m interested in</label>
                <select id="contact-interest" name="interest" value={interest} onChange={(event) => setInterest(event.target.value)} className="w-full min-h-12 px-3 border border-border-gray rounded-sm bg-ivory focus:border-gold focus:outline-none">
                  <option value="">Select an option</option>
                  <option>Buying a home</option>
                  <option>Renting a property</option>
                  <option>Selling a property</option>
                  <option>Commercial property</option>
                  <option>Property investment</option>
                  <option>Schedule a site visit</option>
                  <option>Something else</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium mb-2">How can we help? *</label>
                <textarea id="contact-message" name="message" required maxLength={2000} rows={5} defaultValue={requestedProperty ? `I’d like to know more about ${requestedProperty.title} in ${requestedProperty.location} and arrange a site visit.` : ''} className="w-full px-3 py-3 border border-border-gray rounded-sm bg-ivory resize-y focus:border-gold focus:outline-none" placeholder="Share your preferred location, budget or any questions you have." />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>{submitting ? 'Sending…' : 'Send enquiry'}</Button>
              {submission.message && <p role={submission.type === 'error' ? 'alert' : 'status'} className={`text-sm ${submission.type === 'error' ? 'text-red-700' : 'text-text-gray'}`}>{submission.message} {submission.type === 'error' && <a className="underline hover:text-gold" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Property enquiry${interest ? `: ${interest}` : ''}`)}`}>{CONTACT_EMAIL}</a>}</p>}
            </form>
          </div>
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border-gray pt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <p className="text-body text-text-gray">Still exploring? Browse available homes and spaces across Kolkata.</p>
          <Link to="/properties" className="text-sm font-semibold text-charcoal hover:text-gold">View properties →</Link>
        </div>
      </section>
    </>
  )
}

export default Contact
