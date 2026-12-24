import mongoose from 'mongoose'
import Enquiry from '../models/Enquiry.js'

export async function createEnquiry(values) {
  if (mongoose.connection.readyState !== 1) throw new Error('The enquiry database is unavailable.')
  const enquiry = await Enquiry.create(values)
  return { id: enquiry.id, createdAt: enquiry.createdAt }
}

export function getStorageMode() {
  return mongoose.connection.readyState === 1 ? 'mongodb' : 'disconnected'
}

export async function listEnquiries() {
  if (mongoose.connection.readyState !== 1) throw new Error('The enquiry database is unavailable.')
  return Enquiry.find().sort({ createdAt: -1 }).limit(200).lean()
}

export async function updateEnquiryStatus(id, status) {
  if (mongoose.connection.readyState !== 1) throw new Error('The enquiry database is unavailable.')
  return Enquiry.findByIdAndUpdate(id, { status }, { returnDocument: 'after', runValidators: true }).lean()
}
