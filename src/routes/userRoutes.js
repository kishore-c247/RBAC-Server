import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import { fetchUsers } from "../controllers/adminController.js";
import { ROLES } from "../constants/constants.js";

const router = express.Router();

/**
 * User Routes
 * GET /api/users - Returns list of all users (ADMIN only)
 */
router.get("/", protect, authorizeRoles(ROLES.ADMIN), fetchUsers);

export default router;
