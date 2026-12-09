import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env.js'
import { errorHandler } from './middleware/error-handler.middleware.js'
import { notFoundHandler } from './middleware/not-found.middleware.js'
import healthRoutes from './routes/health.routes.js'

const app = express()

const corsOptions = {
  origin(origin, callback) {
    if (!origin || origin === env.clientUrl) {
      return callback(null, true)
    }

    const error = new Error('Origin not allowed by CORS.')
    error.status = 403
    return callback(error)
  },
  credentials: true,
}

morgan.token('safe-path', (req) => req.path)
const requestLogFormat = env.nodeEnv === 'production'
  ? ':method :safe-path :status'
  : ':method :safe-path :status :response-time ms'

app.use(helmet())
app.use(cors(corsOptions))
app.use(morgan(requestLogFormat))
app.use(cookieParser())
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb', parameterLimit: 1000 }))

app.use('/api', healthRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
