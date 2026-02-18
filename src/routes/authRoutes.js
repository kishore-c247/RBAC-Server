import express from "express";
import {
  register,
  login,
  refreshToken,
} from "../controllers/authController.js";
import { validateRegister } from "../middlewares/validationMiddleware.js";

const router = express.Router();

/**
 * Authentication Routes
 * Handles user registration, login, and token refresh
 */

// POST /api/auth/register
// Register a new user with email and password
// Middleware: validateRegister - Validates input fields
router.post("/register", validateRegister, register);

// POST /api/auth/login
// Authenticate user and return access + refresh tokens
router.post("/login", login);

// POST /api/auth/refresh-token
// Refresh expired access token using refresh token
// Implements token rotation for enhanced security
router.post("/refresh-token", refreshToken);

export default router;
