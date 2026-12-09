import { env } from './config/env.js'
import mongoose from 'mongoose'
import app from './app.js'
import { connectDatabase } from './config/database.js'

let httpServer
let shutdownRequested = false
let shutdownPromise
let startupPromise
let databaseDisconnectPromise
let startupFailureReported = false

function reportStartupFailure(error) {
  if (!startupFailureReported) {
    console.error(`MarketPulse backend startup failed: ${error.message}`)
    startupFailureReported = true
  }

  process.exitCode = 1
}

function disconnectDatabaseOnce() {
  if (!databaseDisconnectPromise) {
    databaseDisconnectPromise = mongoose.disconnect()
  }

  return databaseDisconnectPromise
}

function shutdown(signal) {
  if (shutdownPromise) {
    return shutdownPromise
  }

  shutdownRequested = true
  shutdownPromise = (async () => {
    console.log(`Received ${signal}; shutting down MarketPulse backend.`)

    if (startupPromise) {
      try {
        await startupPromise
      } catch (error) {
        reportStartupFailure(error)
      }
    }

    let shutdownFailed = false

    if (httpServer?.listening) {
      try {
        await new Promise((resolve, reject) => {
          httpServer.close((error) => (error ? reject(error) : resolve()))
        })
      } catch {
        console.error('Failed to close the HTTP server cleanly.')
        shutdownFailed = true
      }
    }

    try {
      await disconnectDatabaseOnce()
    } catch {
      console.error('Failed to disconnect from MongoDB cleanly.')
      shutdownFailed = true
    }

    if (shutdownFailed) {
      process.exitCode = 1
    } else {
      console.log('MarketPulse backend shut down cleanly.')
    }
  })()

  return shutdownPromise
}

function handleSignal(signal) {
  shutdown(signal).catch(() => {
    console.error('MarketPulse backend shutdown failed.')
    process.exitCode = 1
  })
}

process.on('SIGINT', () => handleSignal('SIGINT'))
process.on('SIGTERM', () => handleSignal('SIGTERM'))

async function startServer() {
  await connectDatabase()

  if (shutdownRequested) {
    return
  }

  httpServer = app.listen(env.port)
  await new Promise((resolve, reject) => {
    httpServer.once('listening', resolve)
    httpServer.once('error', reject)
  })

  console.log(`MarketPulse backend listening on port ${env.port}`)
}

startupPromise = startServer()

try {
  await startupPromise
} catch (error) {
  reportStartupFailure(error)

  if (!shutdownRequested) {
    try {
      await disconnectDatabaseOnce()
    } catch {
      console.error('Failed to disconnect from MongoDB after startup failure.')
    }
  }
}
