import 'dotenv/config'
import mongoose from 'mongoose'
import { connectDatabase } from '../config/database.js'
import { properties } from '../data/properties.js'
import { seedPropertiesIntoDatabase } from '../repositories/propertyRepository.js'

try {
  await connectDatabase(process.env.MONGODB_URI)
  const result = await seedPropertiesIntoDatabase(properties)
  console.info(`Seeded ${result.upsertedCount} new properties and refreshed ${result.modifiedCount} existing properties.`)
} catch (error) {
  console.error('Could not seed properties:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
