import bcrypt from 'bcryptjs'
import { SESSION_COOKIE_NAME } from '../config/session.js'
import AdminUser from '../models/AdminUser.js'
import { setCsrfToken } from '../middleware/auth.js'

const BCRYPT_ROUNDS = 12
const DUMMY_HASH = bcrypt.hashSync('not-a-real-account-password', BCRYPT_ROUNDS)

function publicAdmin(admin) {
  return { id: admin.id, email: admin.email, role: admin.role }
}

function regenerateSession(request) {
  return new Promise((resolve, reject) => {
    request.session.regenerate((error) => error ? reject(error) : resolve())
  })
}

function destroySession(request) {
  return new Promise((resolve, reject) => {
    request.session.destroy((error) => error ? reject(error) : resolve())
  })
}

export function getCsrfToken(request, response) {
  response.json({ csrfToken: setCsrfToken(request) })
}

export async function login(request, response, next) {
  try {
    const email = typeof request.body?.email === 'string' ? request.body.email.trim().toLowerCase() : ''
    const password = typeof request.body?.password === 'string' ? request.body.password : ''
    const admin = email.length <= 254
      ? await AdminUser.findOne({ email }).select('+passwordHash +failedLoginAttempts +lockUntil')
      : null
    const passwordIsValidLength = password.length <= 64 && Buffer.byteLength(password, 'utf8') <= 72
    const passwordMatches = await bcrypt.compare(passwordIsValidLength ? password : 'invalid-password', admin?.passwordHash || DUMMY_HASH)
    const isLocked = Boolean(admin?.lockUntil && admin.lockUntil.getTime() > Date.now())

    if (!admin || !admin.active || !passwordMatches || admin.role !== 'admin' || isLocked) {
      if (admin?.active && !isLocked) {
        admin.failedLoginAttempts = (admin.failedLoginAttempts || 0) + 1
        if (admin.failedLoginAttempts >= 5) {
          admin.failedLoginAttempts = 0
          admin.lockUntil = new Date(Date.now() + 15 * 60 * 1000)
        }
        await admin.save()
      }
      return response.status(401).json({ error: 'Email or password is incorrect.' })
    }

    admin.failedLoginAttempts = 0
    admin.lockUntil = null
    admin.lastLoginAt = new Date()
    await admin.save()
    await regenerateSession(request)
    request.session.adminId = admin.id
    request.session.authenticatedAt = Date.now()
    const csrfToken = setCsrfToken(request)
    return response.json({ data: publicAdmin(admin), csrfToken })
  } catch (error) {
    return next(error)
  }
}

export function currentAdmin(request, response) {
  response.json({ data: request.admin })
}

export async function logout(request, response, next) {
  try {
    await destroySession(request)
    const sameSite = (process.env.SESSION_COOKIE_SAME_SITE || 'lax').toLowerCase()
    response.clearCookie(SESSION_COOKIE_NAME, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production' || sameSite === 'none',
      sameSite,
      path: '/',
    })
    return response.status(204).end()
  } catch (error) {
    return next(error)
  }
}

export async function changePassword(request, response, next) {
  try {
    const currentPassword = typeof request.body?.currentPassword === 'string' ? request.body.currentPassword : ''
    const newPassword = typeof request.body?.newPassword === 'string' ? request.body.newPassword : ''
    if (newPassword.length < 15 || newPassword.length > 64 || Buffer.byteLength(newPassword, 'utf8') > 72) {
      return response.status(422).json({ error: 'Use a new passphrase between 15 and 64 characters.' })
    }

    const admin = await AdminUser.findById(request.admin.id).select('+passwordHash')
    if (!admin || currentPassword.length > 64 || Buffer.byteLength(currentPassword, 'utf8') > 72 || !await bcrypt.compare(currentPassword, admin.passwordHash)) {
      return response.status(401).json({ error: 'Current password is incorrect.' })
    }

    admin.passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS)
    admin.passwordChangedAt = new Date()
    await admin.save()

    await regenerateSession(request)
    request.session.adminId = admin.id
    request.session.authenticatedAt = Date.now()
    const csrfToken = setCsrfToken(request)
    return response.json({ message: 'Password updated.', csrfToken })
  } catch (error) {
    return next(error)
  }
}
