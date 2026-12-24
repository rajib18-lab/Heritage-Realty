import MongoStore from 'connect-mongo'
import session from 'express-session'

export const SESSION_COOKIE_NAME = process.env.NODE_ENV === 'production'
  ? '__Host-heritage.sid'
  : 'heritage.sid'

export function createSessionMiddleware() {
  const secret = process.env.SESSION_SECRET
  const sameSite = (process.env.SESSION_COOKIE_SAME_SITE || 'lax').toLowerCase()
  if (!secret || secret.length < 32) {
    throw new Error('SESSION_SECRET must contain at least 32 characters.')
  }
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required for persistent authenticated sessions.')
  }
  if (!['lax', 'strict', 'none'].includes(sameSite)) throw new Error('SESSION_COOKIE_SAME_SITE must be lax, strict or none.')
  const secureCookie = process.env.NODE_ENV === 'production' || sameSite === 'none'

  return session({
    name: SESSION_COOKIE_NAME,
    secret,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: 'sessions',
      ttl: 8 * 60 * 60,
      autoRemove: 'native',
    }),
    resave: false,
    saveUninitialized: false,
    rolling: true,
    cookie: {
      httpOnly: true,
      secure: secureCookie,
      sameSite,
      path: '/',
      maxAge: 8 * 60 * 60 * 1000,
    },
  })
}
