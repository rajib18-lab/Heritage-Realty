import mongoose from 'mongoose'

export async function connectDatabase(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI must be configured.')
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  console.info('Connected to MongoDB.')
  return true
}
