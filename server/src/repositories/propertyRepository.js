import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'
import Property from '../models/Property.js'

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function buildFilter(query) {
  const filter = {}
  const term = String(query.q || query.search || '').trim()
  const location = String(query.location || '').trim()
  const minPrice = Number(query.minPrice)
  const maxPrice = Number(query.maxPrice)
  const bedrooms = Number(query.bedrooms)

  if (term) {
    const expression = new RegExp(escapeRegex(term), 'i')
    filter.$or = [{ title: expression }, { location: expression }, { city: expression }, { propertyType: expression }]
  }
  if (location) filter.location = new RegExp(escapeRegex(location), 'i')
  if (query.propertyType) filter.propertyType = query.propertyType
  if (query.listingType) filter.listingType = query.listingType
  if (query.featured === 'true') filter.featured = true
  if (Number.isFinite(minPrice) && query.minPrice !== '') filter.price = { ...filter.price, $gte: minPrice }
  if (Number.isFinite(maxPrice) && query.maxPrice !== '') filter.price = { ...filter.price, $lte: maxPrice }
  if (Number.isFinite(bedrooms) && query.bedrooms !== '') {
    filter.bedrooms = bedrooms === 4 ? { $gte: 4 } : bedrooms
  }
  return filter
}

function getSort(sort) {
  if (sort === 'price-low') return { price: 1 }
  if (sort === 'price-high') return { price: -1 }
  return { createdAt: -1 }
}

function serialize(document) {
  const value = typeof document.toObject === 'function' ? document.toObject() : document
  const { _id, propertyId, ...fields } = value
  return { ...fields, id: propertyId || _id }
}

export async function findProperties(query) {
  const filter = buildFilter(query)
  const sort = getSort(query.sort)

  if (mongoose.connection.readyState !== 1) throw new Error('The property database is unavailable.')
  const documents = await Property.find(filter).sort(sort).lean()
  return documents.map(serialize)
}

export async function findPropertyBySlug(slug) {
  if (mongoose.connection.readyState !== 1) throw new Error('The property database is unavailable.')
  const document = await Property.findOne({ $or: [{ slug }, { propertyId: slug }] }).lean()
  return document ? serialize(document) : null
}

export async function findLocations() {
  if (mongoose.connection.readyState !== 1) throw new Error('The property database is unavailable.')
  return Property.distinct('location')
}

export async function seedPropertiesIntoDatabase(properties) {
  if (mongoose.connection.readyState !== 1) throw new Error('Connect to MongoDB before seeding properties.')
  const operations = properties.map((property) => ({
    updateOne: {
      filter: { propertyId: property.id },
      update: (() => {
        const { id, ...fields } = property
        return { $set: { propertyId: id, ...fields } }
      })(),
      upsert: true,
    },
  }))
  return Property.bulkWrite(operations, { ordered: false, runValidators: true })
}

function slugify(value) {
  return value.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export async function createProperty(values) {
  if (mongoose.connection.readyState !== 1) throw new Error('The property database is unavailable.')
  const property = await Property.create({
    ...values,
    propertyId: `prop_${randomUUID()}`,
    slug: values.slug || slugify(values.title),
  })
  return serialize(property)
}

export async function updateProperty(id, values) {
  if (mongoose.connection.readyState !== 1) throw new Error('The property database is unavailable.')
  const update = { ...values }
  if (update.title && !update.slug) update.slug = slugify(update.title)
  const property = await Property.findOneAndUpdate(
    { $or: [{ propertyId: id }, { slug: id }] },
    { $set: update },
    { returnDocument: 'after', runValidators: true },
  )
  return property ? serialize(property) : null
}

export async function removeProperty(id) {
  if (mongoose.connection.readyState !== 1) throw new Error('The property database is unavailable.')
  const result = await Property.deleteOne({ $or: [{ propertyId: id }, { slug: id }] })
  return result.deletedCount > 0
}
