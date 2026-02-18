import jwt from "jsonwebtoken";

/**
 * Generate JWT Access Token
 *
 * Token Contents:
 * - id: User ID for identifying the user
 * - role: User role for RBAC authorization checks
 *
 * Expiration: 15 minutes (short-lived for security)
 * Usage: Used for API authentication and authorization
 * Secret: JWT_ACCESS_SECRET (should be strong, random string)
 */
export const generateAccessToken = (user) =>
  jwt.sign(
    {
      id: user._id,
      name: user.name,
      role: user.role, // RBAC role included for authorization
    },
    process.env.JWT_ACCESS_SECRET,
    {
      // Use environment variable for access token expiration if set
      // Example: JWT_ACCESS_EXPIRES=15m or 900s
      expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m",
      algorithm: "HS256",
    },
  );

/**
 * Generate JWT Refresh Token
 *
 * Token Contents:
 * - id: User ID for identifying the user
 *
 * Expiration: 7 days (long-lived for convenience)
 * Usage: Used to request new access tokens when current one expires
 * Secret: JWT_REFRESH_SECRET (should be different from access secret)
 *
 * Note: Refresh tokens are also stored in database for:
 * - Token rotation and validation
 * - Logout functionality (tokens can be invalidated)
 * - Replay attack prevention
 */
export const generateRefreshToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, {
    // Use environment variable for refresh token expiration if set
    // Example: JWT_REFRESH_EXPIRES=7d or 604800s
    expiresIn: process.env.JWT_REFRESH_EXPIRES || "7d",
    algorithm: "HS256",
  });
