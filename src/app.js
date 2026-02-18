import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import usersRoutes from "./routes/userRoutes.js";
import { errorHandler } from "./middlewares/errorMiddleware.js";

const app = express();

// CORS Middleware - Enable cross-origin requests
// In production, restrict origin to specific frontend domain
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// Body Parser Middleware - Parse JSON request bodies
app.use(express.json());

// Health Check Route
app.get("/health", (req, res) => {
  res.json({ message: "Server is running" });
});

// Authentication Routes
// POST /api/auth/register - Register new user
// POST /api/auth/login - Authenticate user and get tokens
// POST /api/auth/refresh-token - Refresh access token
app.use("/api/auth", authRoutes);

// Admin Routes (Protected - requires ADMIN role)
// GET /api/admin - Fetch all users (admin only)
app.use("/api/admin", adminRoutes);
app.use("/api/users", usersRoutes); // New Users Route

// 404 Not Found Handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.path,
  });
});

// Global Error Handler Middleware (must be last)
// Catches all errors from routes and other middlewares
app.use(errorHandler);

export default app;
