import mongoose from 'mongoose'
import { createEnquiry, listEnquiries, updateEnquiryStatus } from '../repositories/enquiryRepository.js'
import { createProperty, findProperties, removeProperty, updateProperty } from '../repositories/propertyRepository.js'

const PROPERTY_TYPES = ['apartment', 'villa', 'plot', 'commercial']
const LISTING_TYPES = ['sale', 'rent']
const PROPERTY_STATUSES = ['available', 'sold', 'rented']
const ENQUIRY_STATUSES = ['new', 'contacted', 'closed']

function isText(value, minimum, maximum) {
  return typeof value === 'string' && value.trim().length >= minimum && value.trim().length <= maximum
}

function validateProperty(input) {
  const errors = []
  if (!isText(input.title, 3, 160)) errors.push('Title must be between 3 and 160 characters.')
  if (!isText(input.description, 10, 5000)) errors.push('Description must be between 10 and 5,000 characters.')
  if (!Number.isFinite(input.price) || input.price < 0) errors.push('Price must be a non-negative number.')
  if (!LISTING_TYPES.includes(input.listingType)) errors.push('Choose sale or rent as the listing type.')
  if (!PROPERTY_TYPES.includes(input.propertyType)) errors.push('Choose a valid property type.')
  if (!isText(input.location, 2, 120)) errors.push('Location must be between 2 and 120 characters.')
  if (!isText(input.city, 2, 100)) errors.push('City must be between 2 and 100 characters.')
  if (!Number.isInteger(input.bedrooms) || input.bedrooms < 0 || input.bedrooms > 50) errors.push('Bedrooms must be a whole number from 0 to 50.')
  if (!Number.isInteger(input.bathrooms) || input.bathrooms < 0 || input.bathrooms > 50) errors.push('Bathrooms must be a whole number from 0 to 50.')
  if (!input.area || !Number.isFinite(input.area.value) || input.area.value <= 0 || !isText(input.area.unit, 1, 20)) errors.push('Enter a valid property area and unit.')
  if (!Array.isArray(input.images) || input.images.length < 1 || input.images.length > 15 || input.images.some((image) => {
    if (typeof image !== 'string' || image.length > 2048) return true
    try { return new URL(image).protocol !== 'https:' } catch { return true }
  })) errors.push('Add between 1 and 15 valid HTTP or HTTPS image URLs.')
  if (!Array.isArray(input.amenities) || input.amenities.length > 30 || input.amenities.some((item) => !isText(item, 1, 80))) errors.push('Amenities must be a list of up to 30 short labels.')
  if (input.status !== undefined && !PROPERTY_STATUSES.includes(input.status)) errors.push('Choose a valid property status.')
  if (input.featured !== undefined && typeof input.featured !== 'boolean') errors.push('Featured must be true or false.')
  if (!input.agent || !isText(input.agent.name, 2, 100) || !isText(input.agent.phone, 7, 30) || !/^[+()\d .-]{7,30}$/.test(input.agent.phone)) errors.push('Enter a valid agent name and phone number.')
  if (input.slug !== undefined && (!isText(input.slug, 3, 180) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug))) errors.push('Slug can contain lowercase letters, numbers and hyphens.')
  if (errors.length) return { errors }

  return {
    value: {
      title: input.title.trim(),
      slug: input.slug?.trim(),
      description: input.description.trim(),
      price: input.price,
      currency: 'INR',
      listingType: input.listingType,
      propertyType: input.propertyType,
      location: input.location.trim(),
      city: input.city.trim(),
      bedrooms: input.bedrooms,
      bathrooms: input.bathrooms,
      area: { value: input.area.value, unit: input.area.unit.trim() },
      images: input.images.map((image) => image.trim()),
      amenities: input.amenities.map((item) => item.trim()),
      status: input.status || 'available',
      featured: input.featured ?? false,
      agent: { name: input.agent.name.trim(), phone: input.agent.phone.trim() },
    },
  }
}

function isDuplicateKey(error) {
  return error?.code === 11000
}

export async function listAdminProperties(request, response) {
  const properties = await findProperties({ sort: 'newest' })
  response.json({ data: properties })
}

export async function createAdminProperty(request, response) {
  const validation = validateProperty(request.body || {})
  if (validation.errors) return response.status(422).json({ error: validation.errors.join(' ') })
  try {
    const property = await createProperty(validation.value)
    return response.status(201).json({ data: property })
  } catch (error) {
    if (isDuplicateKey(error)) return response.status(409).json({ error: 'A property with this slug already exists.' })
    throw error
  }
}

export async function updateAdminProperty(request, response) {
  const validation = validateProperty(request.body || {})
  if (validation.errors) return response.status(422).json({ error: validation.errors.join(' ') })
  try {
    const property = await updateProperty(request.params.id, validation.value)
    if (!property) return response.status(404).json({ error: 'Property not found.' })
    return response.json({ data: property })
  } catch (error) {
    if (isDuplicateKey(error)) return response.status(409).json({ error: 'A property with this slug already exists.' })
    throw error
  }
}

export async function deleteAdminProperty(request, response) {
  const removed = await removeProperty(request.params.id)
  if (!removed) return response.status(404).json({ error: 'Property not found.' })
  return response.status(204).end()
}

export async function listAdminEnquiries(request, response) {
  const enquiries = await listEnquiries()
  response.json({ data: enquiries })
}

export async function setEnquiryStatus(request, response) {
  const { status } = request.body || {}
  if (!ENQUIRY_STATUSES.includes(status)) return response.status(422).json({ error: 'Choose new, contacted or closed.' })
  if (!mongoose.isValidObjectId(request.params.id)) return response.status(404).json({ error: 'Enquiry not found.' })
  const enquiry = await updateEnquiryStatus(request.params.id, status)
  if (!enquiry) return response.status(404).json({ error: 'Enquiry not found.' })
  return response.json({ data: enquiry })
}
