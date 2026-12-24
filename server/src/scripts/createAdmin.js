import 'dotenv/config'
import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'
import { connectDatabase } from '../config/database.js'
import AdminUser from '../models/AdminUser.js'

const email = (process.env.BOOTSTRAP_ADMIN_EMAIL || '').trim().toLowerCase()
const password = process.env.BOOTSTRAP_ADMIN_PASSWORD || ''

try {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error('Set a valid BOOTSTRAP_ADMIN_EMAIL in server/.env.')
  }
  if (password.length < 15 || password.length > 64 || Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('Set BOOTSTRAP_ADMIN_PASSWORD to a passphrase of 15–64 characters (maximum 72 UTF-8 bytes).')
  }

  await connectDatabase(process.env.MONGODB_URI)
  if (await AdminUser.exists({ email })) throw new Error(`An admin account already exists for ${email}.`)

  const passwordHash = await bcrypt.hash(password, 12)
  await AdminUser.create({ email, passwordHash, role: 'admin', active: true })
  console.info(`Created admin account for ${email}. Remove BOOTSTRAP_ADMIN_PASSWORD from server/.env now.`)
} catch (error) {
  console.error('Could not create admin account:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
