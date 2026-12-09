import { env } from '../config/env.js'

const productionMessages = new Map([
  [400, 'Bad request.'],
  [401, 'Unauthorized.'],
  [403, 'Forbidden.'],
  [404, 'Route not found.'],
  [413, 'Request body is too large.'],
  [429, 'Too many requests.'],
])

export function errorHandler(error, _req, res, next) {
  if (res.headersSent) {
    return next(error)
  }

  const candidateStatus = Number(error.statusCode ?? error.status)
  const statusCode = Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus <= 599
    ? candidateStatus
    : 500

  let message
  if (env.nodeEnv === 'production') {
    message = productionMessages.get(statusCode) ?? 'Internal server error.'
  } else {
    message = statusCode >= 500 ? (error.message || 'Internal server error.') : (error.message || 'Request failed.')
  }

  res.status(statusCode).json({
    status: 'error',
    message,
  })
}
