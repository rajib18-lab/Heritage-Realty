export function notFound(request, response) {
  response.status(404).json({ error: `Route ${request.method} ${request.path} was not found.` })
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) return next(error)
  console.error(error)
  response.status(error.status || 500).json({
    error: process.env.NODE_ENV === 'production' ? 'The server could not complete this request.' : error.message,
  })
}
