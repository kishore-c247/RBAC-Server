/**
 * Application Constants
 * Defines roles, token types, and HTTP status codes used throughout the application
 */

// User roles for RBAC (Role-Based Access Control)
export const ROLES = {
  ADMIN: "admin", // Administrator with full access
  USER: "user", // Regular user with limited access
};

// JWT Token types
export const TOKEN_TYPES = {
  ACCESS: "ACCESS", // Short-lived access token (15 minutes)
  REFRESH: "REFRESH", // Long-lived refresh token (7 days)
};

// HTTP Status Codes for API responses
export const STATUS_CODES = {
  OK: 200, // Request successful
  CREATED: 201, // Resource created successfully
  BAD_REQUEST: 400, // Invalid request parameters
  UNAUTHORIZED: 401, // Authentication required or failed
  FORBIDDEN: 403, // Insufficient permissions (RBAC)
  SERVER_ERROR: 500, // Internal server error
};
