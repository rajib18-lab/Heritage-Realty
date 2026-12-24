import { randomBytes, timingSafeEqual } from 'node:crypto'
import AdminUser from '../models/AdminUser.js'

export async function requireAuthentication(request, response, next) {
  try {
    if (!request.session?.adminId) return response.status(401).json({ error: 'Authentication required.' })
    const admin = await AdminUser.findById(request.session.adminId).select('_id email role active passwordChangedAt')
    if (!admin?.active || admin.role !== 'admin') {
      request.session.destroy(() => {})
      return response.status(401).json({ error: 'Authentication required.' })
    }

    const sessionStartedAt = Number(request.session.authenticatedAt || 0)
    if (admin.passwordChangedAt && sessionStartedAt < admin.passwordChangedAt.getTime()) {
      request.session.destroy(() => {})
      return response.status(401).json({ error: 'Your session has expired. Please sign in again.' })
    }

    request.admin = { id: admin.id, email: admin.email, role: admin.role }
    return next()
  } catch (error) {
    return next(error)
  }
}

export function requireRole(role) {
  return (request, response, next) => {
    if (request.admin?.role !== role) return response.status(403).json({ error: 'You do not have permission to perform this action.' })
    return next()
  }
}

export function csrfProtection(allowedOrigins) {
  return (request, response, next) => {
    const origin = request.get('origin')
    if (origin && !allowedOrigins.includes(origin)) {
      return response.status(403).json({ error: 'Request origin is not allowed.' })
    }

    const supplied = request.get('x-csrf-token') || ''
    const expected = request.session?.csrfToken || ''
    const suppliedBuffer = Buffer.from(supplied)
    const expectedBuffer = Buffer.from(expected)
    if (!supplied || suppliedBuffer.length !== expectedBuffer.length || !timingSafeEqual(suppliedBuffer, expectedBuffer)) {
      return response.status(403).json({ error: 'The security token is missing or expired. Refresh and try again.' })
    }
    return next()
  }
}

export function setCsrfToken(request) {
  if (!request.session.csrfToken) request.session.csrfToken = randomBytes(32).toString('hex')
  return request.session.csrfToken
}
