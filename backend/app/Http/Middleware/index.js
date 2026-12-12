import { AppError } from '../../Exceptions/AppError.js';

export const asyncHandler = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
export const notFound = (req, res, next) => next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
export const errorHandler = (error, req, res, next) => {
  const status = error.statusCode || (error.name === 'CastError' ? 422 : 500);
  const message = status === 500 ? 'Internal server error.' : error.message;
  if (status === 500) console.error(error);
  res.status(status).json({ success: false, error: message, details: error.details });
};
