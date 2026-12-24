import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { changePassword, currentAdmin, getCsrfToken, login, logout } from '../controllers/authController.js'
import { csrfProtection, requireAuthentication, requireRole } from '../middleware/auth.js'

export default function createAuthRoutes(allowedOrigins) {
  const router = Router()
  const csrf = csrfProtection(allowedOrigins)

  router.get('/csrf', getCsrfToken)
  router.post('/login', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many sign-in attempts. Try again later.' },
  }), csrf, login)
  router.get('/me', requireAuthentication, requireRole('admin'), currentAdmin)
  router.post('/logout', csrf, requireAuthentication, requireRole('admin'), logout)
  router.put('/password', csrf, requireAuthentication, requireRole('admin'), changePassword)

  return router
}
