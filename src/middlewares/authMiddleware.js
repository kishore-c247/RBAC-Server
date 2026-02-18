import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * Authentication Middleware - Protect Routes
 * Verifies JWT access token in Authorization header
 * Validates token signature and expiration
 * Attaches user object to request for use in controllers
 * Returns 401 if token is missing, invalid, or expired
 */
export const protect = async (req, res, next) => {
  try {
    // Extract JWT from Authorization header (Bearer token format)
    const token = req.headers.authorization?.split(" ")[1];

    if (!token)
      return res
        .status(401)
        .json({ message: "Unauthorized: No token provided" });

    // Verify JWT signature and expiration using JWT_ACCESS_SECRET
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // Retrieve user from database (excluding password for security)
    req.user = await User.findById(decoded.id).select("-password");

    // User object now available in req.user for downstream middleware/controllers
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError")
      return res
        .status(401)
        .json({ message: "Token expired. Please refresh your token." });
    if (error.name === "JsonWebTokenError")
      return res.status(401).json({ message: "Invalid token" });

    res.status(401).json({ message: "Authentication failed" });
  }
};

/**
 * Role-Based Authorization Middleware
 * Checks if authenticated user has required role for accessing route
 * Used in conjunction with protect() middleware
 * Returns 403 Forbidden if user role is not in allowed roles
 *
 * Usage: router.get("/admin", protect, authorizeRoles(ROLES.ADMIN), handler)
 */
export const authorizeRoles =
  (...roles) =>
  (req, res, next) => {
    // Verify user has one of the required roles for RBAC
    if (!req.user || !roles.includes(req.user.role))
      return res.status(403).json({
        message: "Forbidden: Insufficient permissions",
        userRole: req.user?.role,
        requiredRoles: roles,
      });

    // User has required role, proceed to next middleware/controller
    next();
  };
