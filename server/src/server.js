import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'
import { connectDatabase } from './config/database.js'
import createApiRoutes from './routes/apiRoutes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { getStorageMode } from './repositories/enquiryRepository.js'
import { createSessionMiddleware } from './config/session.js'

const app = express()
const port = Number(process.env.PORT) || 5000
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',').map((origin) => origin.trim()).filter(Boolean)

app.disable('x-powered-by')
if (process.env.TRUST_PROXY === 'true') app.set('trust proxy', 1)
app.use(helmet())
app.use(cors({ origin: allowedOrigins, credentials: true }))
app.use(express.json({ limit: '100kb' }))
app.use(createSessionMiddleware())
app.use('/api/enquiries', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many enquiries from this connection. Please try again later.' },
}))

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok', database: getStorageMode() })
})
app.use('/api', createApiRoutes(allowedOrigins))
app.use(notFound)
app.use(errorHandler)

async function start() {
  try {
    if (process.env.NODE_ENV === 'production' && (!process.env.CLIENT_ORIGIN || allowedOrigins.some((origin) => /localhost|127\.0\.0\.1/.test(origin)))) {
      throw new Error('Set CLIENT_ORIGIN to the exact production frontend origin.')
    }
    await connectDatabase(process.env.MONGODB_URI)
    app.listen(port, () => console.info(`Heritage Realty API listening on http://localhost:${port}`))
  } catch (error) {
    console.error('Could not connect to MongoDB:', error.message)
    process.exitCode = 1
  }
}

async function stop() {
  await mongoose.disconnect()
  process.exit(0)
}

process.on('SIGINT', stop)
process.on('SIGTERM', stop)

start()
