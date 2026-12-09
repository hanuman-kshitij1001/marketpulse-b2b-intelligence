import mongoose from 'mongoose'
import { env } from './env.js'

let pendingConnection

function hasDatabaseInUri(uri) {
  const authorityAndPath = uri.replace(/^mongodb(?:\+srv)?:\/\//i, '').split(/[?#]/, 1)[0]
  const pathSeparator = authorityAndPath.indexOf('/')

  return pathSeparator !== -1 && authorityAndPath.slice(pathSeparator + 1).length > 0
}

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  if (pendingConnection) {
    return pendingConnection
  }

  const options = hasDatabaseInUri(env.mongodbUri) ? {} : { dbName: 'marketpulse' }

  pendingConnection = mongoose.connect(env.mongodbUri, options)
    .then((connection) => {
      console.log(`MongoDB connected to database "${connection.connection.name}".`)
      return connection
    })
    .catch(() => {
      throw new Error('MongoDB connection failed. Check the database configuration and availability.')
    })

  try {
    return await pendingConnection
  } finally {
    pendingConnection = undefined
  }
}
