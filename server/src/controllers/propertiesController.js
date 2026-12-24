import { findLocations, findProperties, findPropertyBySlug } from '../repositories/propertyRepository.js'

export async function listProperties(request, response) {
  const result = await findProperties(request.query)
  response.json({ data: result, count: result.length })
}

export async function getProperty(request, response) {
  const property = await findPropertyBySlug(request.params.slug)
  if (!property) return response.status(404).json({ error: 'Property not found.' })
  return response.json({ data: property })
}

export async function listLocations(request, response) {
  const locations = await findLocations()
  response.json({ data: locations })
}
