import User from "../models/User.js";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";
import jwt from "jsonwebtoken";

/**
 * User Registration Controller
 * Creates a new user account with email and password
 * Returns 201 on success, 400 if email already exists
 */
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  // Check if user already exists in database to prevent duplicates
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "User already exists" });

  // Create new user with default USER role
  const user = await User.create({ name, email, password });

  res.status(201).json({
    message: "User registered successfully",
    userId: user._id,
  });
};

/**
 * User Login Controller
 * Authenticates user with email and password
 * Returns access token, refresh token, and user info with RBAC role
 * Returns 400 if credentials are invalid
 */
export const login = async (req, res) => {
  const { email, password } = req.body;

  // Find user by email and validate password using bcrypt comparison
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password)))
    return res.status(400).json({ message: "Invalid email or password" });

  // Generate JWT tokens:
  // - Access token: Short-lived (15m), contains user ID and role for RBAC
  // - Refresh token: Long-lived (7d), used to request new access tokens
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // Store refresh token in database for validation during token refresh
  // Enables token rotation and logout functionality
  user.refreshToken = refreshToken;
  await user.save();

  res.status(200).json({
    message: "Login successful",
    accessToken,
    refreshToken,
    // Return user info including RBAC role for frontend authorization
    user: {
      id: user._id,
      role: user.role,
      name: user.name,
      email: user.email,
    },
  });
};

/**
 * Token Refresh Controller
 * Validates and refreshes expired access tokens using refresh token
 * Implements token rotation for enhanced security and prevents replay attacks
 * Returns new access and refresh tokens with RBAC user information
 *
 * Security Features:
 * - Verifies JWT signature and expiration
 * - Validates token exists in database (prevents reuse after logout)
 * - Implements token rotation (old token becomes invalid)
 * - Returns updated user role info for RBAC enforcement
 */
export const refreshToken = async (req, res) => {
  const { refreshToken } = req.body;

  // Validate refresh token is provided in request body
  if (!refreshToken)
    return res.status(401).json({ message: "Refresh token is required" });

  try {
    // Verify JWT signature and expiration using JWT_REFRESH_SECRET
    // Throws error if token is invalid, tampered, or expired
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    // Retrieve user from database using user ID from JWT payload
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // CRITICAL Security Check: Verify the provided token matches DB stored token
    // This prevents token replay attacks and ensures logout functionality:
    // When user logs out, the DB token is cleared, making old tokens invalid
    // When token is refreshed, the old token is replaced, invalidating it
    if (user.refreshToken !== refreshToken)
      return res
        .status(403)
        .json({ message: "Invalid refresh token. Token mismatch." });

    // Generate new tokens with updated expiry times
    const newAccessToken = generateAccessToken(user); // 15 min expiry, includes role for RBAC
    const newRefreshToken = generateRefreshToken(user); // 7 day expiry

    // Token Rotation: Replace old refresh token with new one in database
    // This ensures that only the latest token is valid
    // Previous refresh tokens become immediately invalid
    user.refreshToken = newRefreshToken;
    await user.save();

    res.status(200).json({
      message: "Token refreshed successfully",
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
      // Include RBAC user info for frontend to update user state and permissions
      user: {
        id: user._id,
        role: user.role, // RBAC role for authorization checks
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    // Handle different JWT validation errors with specific messages
    if (error.name === "TokenExpiredError")
      return res
        .status(403)
        .json({ message: "Refresh token has expired. Please login again." });
    if (error.name === "JsonWebTokenError")
      return res
        .status(403)
        .json({ message: "Invalid refresh token format or signature" });

    // Generic fallback error
    res.status(403).json({ message: "Refresh token validation failed" });
  }
};
