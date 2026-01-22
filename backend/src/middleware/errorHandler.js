function errorHandler(err, req, res, next) {
  console.error('Error:', err);

  // Default error
  let statusCode = 500;
  let message = 'Internal server error';
  let details = null;

  // Handle specific error types
  if (err.message) {
    message = err.message;
  }

  // Validation errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
  }

  // Unauthorized errors
  if (err.message.includes('token') || err.message.includes('Unauthorized')) {
    statusCode = 401;
  }

  // Forbidden errors
  if (err.message.includes('permission') || err.message.includes('access')) {
    statusCode = 403;
  }

  // Not found errors
  if (err.message.includes('not found')) {
    statusCode = 404;
  }

  // Send response
  res.status(statusCode).json({
    error: message,
    ...(details && { details })
  });
}

module.exports = errorHandler;
