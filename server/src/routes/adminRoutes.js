import { Router } from 'express'
import { createAdminProperty, deleteAdminProperty, listAdminEnquiries, listAdminProperties, setEnquiryStatus, updateAdminProperty } from '../controllers/adminController.js'
import { csrfProtection, requireAuthentication, requireRole } from '../middleware/auth.js'

export default function createAdminRoutes(allowedOrigins) {
  const router = Router()
  router.use(requireAuthentication, requireRole('admin'))
  router.get('/properties', listAdminProperties)
  router.post('/properties', csrfProtection(allowedOrigins), createAdminProperty)
  router.put('/properties/:id', csrfProtection(allowedOrigins), updateAdminProperty)
  router.delete('/properties/:id', csrfProtection(allowedOrigins), deleteAdminProperty)
  router.get('/enquiries', listAdminEnquiries)
  router.patch('/enquiries/:id/status', csrfProtection(allowedOrigins), setEnquiryStatus)
  return router
}
