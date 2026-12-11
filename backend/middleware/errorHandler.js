/**
 * Centralized Express error-handling middleware.
 * Normalizes malformed JSON, Mongoose validation/cast errors, and unexpected errors
 * into consistent JSON responses.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Handle malformed JSON payloads from express.json()
  if (
    err instanceof SyntaxError &&
    err.status === 400 &&
    (err.type === 'entity.parse.failed' || 'body' in err)
  ) {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON in request body',
    });
  }

  // Handle Mongoose schema validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.keys(err.errors).reduce((acc, field) => {
      acc[field] = err.errors[field].message;
      return acc;
    }, {});

    return res.status(400).json({
      success: false,
      message: 'Invalid input data',
      errors,
    });
  }

  // Handle Mongoose invalid ObjectId cast errors
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid calculation ID format',
    });
  }

  if (err.statusCode && err.statusCode < 500) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message || 'Bad request',
    });
  }

  console.error('Unhandled server error:', err);

  return res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
};

export default errorHandler;
