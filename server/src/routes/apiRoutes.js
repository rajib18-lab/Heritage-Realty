import { Router } from 'express'
import { getProperty, listLocations, listProperties } from '../controllers/propertiesController.js'
import { submitEnquiry } from '../controllers/enquiriesController.js'
import createAuthRoutes from './authRoutes.js'
import createAdminRoutes from './adminRoutes.js'

export default function createApiRoutes(allowedOrigins) {
  const router = Router()

  router.use('/auth', createAuthRoutes(allowedOrigins))
  router.use('/admin', createAdminRoutes(allowedOrigins))
  router.get('/properties', listProperties)
  router.get('/locations', listLocations)
  router.get('/properties/:slug', getProperty)
  router.post('/enquiries', submitEnquiry)

  return router
}
