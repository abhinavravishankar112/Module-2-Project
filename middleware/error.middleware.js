const globalErrorHandler = (error, _req, res, _next) => {
  console.error(error);

  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      error: messages.join(', ')
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      error: `Invalid ${error.path}: ${error.value}`
    });
  }

  if (error.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      error: 'Email already exists'
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: error.message || 'Unexpected failure'
  });
};

const notFoundHandler = (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
};

module.exports = {
  globalErrorHandler,
  notFoundHandler
};
