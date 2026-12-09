import dotenv from 'dotenv'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const currentDirectory = dirname(fileURLToPath(import.meta.url))
const envFilePath = resolve(currentDirectory, '../../.env')
const dotenvResult = dotenv.config({ path: envFilePath })

if (dotenvResult.error && dotenvResult.error.code !== 'ENOENT') {
  throw new Error('Unable to load backend environment configuration.')
}

const rawConfig = {
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  CLIENT_URL: process.env.CLIENT_URL,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
}

const errors = []
const placeholderPattern = /^(?:your[_ -]|<.*>|placeholder|change[_ -]?me|replace[_ -]?me)/i

for (const [key, value] of Object.entries(rawConfig)) {
  if (typeof value !== 'string' || value.trim() === '') {
    errors.push(`${key} is required.`)
  } else if (placeholderPattern.test(value.trim())) {
    errors.push(`${key} must be set to a real configuration value.`)
  }
}

const allowedNodeEnvironments = new Set(['development', 'test', 'production'])
if (rawConfig.NODE_ENV && !allowedNodeEnvironments.has(rawConfig.NODE_ENV)) {
  errors.push('NODE_ENV must be development, test, or production.')
}

const port = Number(rawConfig.PORT)
if (rawConfig.PORT && (!Number.isInteger(port) || port < 1 || port > 65535)) {
  errors.push('PORT must be an integer between 1 and 65535.')
}

if (rawConfig.CLIENT_URL) {
  try {
    const clientUrl = new URL(rawConfig.CLIENT_URL)
    if (!['http:', 'https:'].includes(clientUrl.protocol)) {
      errors.push('CLIENT_URL must use http or https.')
    }
  } catch {
    errors.push('CLIENT_URL must be a valid URL.')
  }
}

if (rawConfig.MONGODB_URI && !/^mongodb(?:\+srv)?:\/\//i.test(rawConfig.MONGODB_URI)) {
  errors.push('MONGODB_URI must be a MongoDB connection URI.')
}

if (errors.length > 0) {
  throw new Error(`Invalid backend environment configuration:\n- ${errors.join('\n- ')}`)
}

export const env = Object.freeze({
  nodeEnv: rawConfig.NODE_ENV,
  port,
  clientUrl: rawConfig.CLIENT_URL,
  mongodbUri: rawConfig.MONGODB_URI,
  jwtSecret: rawConfig.JWT_SECRET,
  jwtExpiresIn: rawConfig.JWT_EXPIRES_IN,
})
