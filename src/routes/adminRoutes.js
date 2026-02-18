import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import {
  fetchUsers,
  fetchUsersByType,
} from "../controllers/adminController.js";
import { ROLES } from "../constants/constants.js";

const router = express.Router();

/**
 * Admin Protected Routes
 * All routes require:
 * 1. Valid JWT access token (protect middleware)
 * 2. User role must be ADMIN (authorizeRoles middleware)
 */

// GET /api/admin
// Fetch all users in the system
// Protected: Requires ADMIN role
router.get(
  "/",
  protect, // Authenticate user
  authorizeRoles(ROLES.ADMIN), // Authorize admin role for RBAC
  fetchUsers,
);

// GET /api/admin/types
// Returns users grouped by role/type (e.g., { admin: [...], user: [...] })
router.get("/types", protect, authorizeRoles(ROLES.ADMIN), fetchUsersByType);
export default router;
