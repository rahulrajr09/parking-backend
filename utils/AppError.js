// A custom error class that carries an HTTP status code with it,
// so route handlers can just do: next(new AppError('message', 404))
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = AppError;
