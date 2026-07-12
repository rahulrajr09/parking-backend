// Centralized error handler. Any route that calls next(err) ends up here.
// Express recognizes this as an error handler because it has 4 arguments.
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
}

module.exports = errorHandler;
