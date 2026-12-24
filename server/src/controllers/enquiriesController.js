import { createEnquiry } from '../repositories/enquiryRepository.js'
import { findPropertyBySlug } from '../repositories/propertyRepository.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[+()\d .-]{7,30}$/

export async function submitEnquiry(request, response, next) {
  try {
    const { name, phone, email = '', interest = '', property = '', message, source = 'contact' } = request.body || {}
    const cleanName = typeof name === 'string' ? name.trim() : ''
    const cleanPhone = typeof phone === 'string' ? phone.trim() : ''
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''
    const cleanInterest = typeof interest === 'string' ? interest.trim() : ''
    const cleanProperty = typeof property === 'string' ? property.trim() : ''
    const cleanMessage = typeof message === 'string' ? message.trim() : ''

    const digitCount = cleanPhone.replace(/\D/g, '').length
    if (cleanName.length < 2 || cleanName.length > 100) {
      return response.status(422).json({ error: 'Name must be between 2 and 100 characters.' })
    }
    if (!PHONE_PATTERN.test(cleanPhone) || digitCount < 7) {
      return response.status(422).json({ error: 'Enter a valid phone number.' })
    }
    if (cleanEmail && (cleanEmail.length > 150 || !EMAIL_PATTERN.test(cleanEmail))) {
      return response.status(422).json({ error: 'Enter a valid email address.' })
    }
    if (cleanMessage.length < 2 || cleanMessage.length > 2000) {
      return response.status(422).json({ error: 'Message must be between 2 and 2,000 characters.' })
    }
    if (cleanInterest.length > 100 || cleanProperty.length > 120) {
      return response.status(422).json({ error: 'Enquiry details are too long.' })
    }
    if (!['contact', 'property_detail'].includes(source)) {
      return response.status(422).json({ error: 'Invalid enquiry source.' })
    }
    if (cleanProperty && !await findPropertyBySlug(cleanProperty)) {
      return response.status(422).json({ error: 'The selected property could not be found.' })
    }

    const saved = await createEnquiry({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      interest: cleanInterest,
      property: cleanProperty,
      message: cleanMessage,
      source,
    })

    return response.status(201).json({
      message: 'Your enquiry has been received.',
      data: { id: saved.id, createdAt: saved.createdAt },
    })
  } catch (error) {
    return next(error)
  }
}
