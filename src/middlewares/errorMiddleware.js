/**
 * Global Error Handler Middleware
 * Catches all errors thrown in route handlers and middlewares
 * Returns consistent error response format with appropriate HTTP status codes
 *
 * Usage: Must be registered AFTER all other middleware/routes in app.js
 * Example: app.use(errorHandler)
 */
export const errorHandler = (err, req, res, next) => {
  // Extract error status code (defaults to 500 for server errors)
  const statusCode = err.status || err.statusCode || 500;

  // Extract error message
  const message = err.message || "Internal Server Error";

  // Log error for debugging (in production, use proper logging service)
  console.error(`[${new Date().toISOString()}] Error:`, {
    status: statusCode,
    message: message,
    path: req.path,
    method: req.method,
  });

  // Send error response with consistent format
  res.status(statusCode).json({
    success: false,
    status: statusCode,
    message: message,
    // Include error details only in development environment
    ...(process.env.NODE_ENV === "development" && { error: err.stack }),
  });
};
