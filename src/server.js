import dotenv from "dotenv";
import connectDB from "./config/db.js";
import app from "./app.js";
import User from "./models/User.js";
import { ROLES } from "./constants/constants.js";

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB database
connectDB();

/* ==============================
   CREATE DEFAULT ADMIN (SEED)
============================== */
const createDefaultAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: ROLES.ADMIN });

    if (!adminExists) {
      await User.create({
        name: process.env.DEFAULT_ADMIN_NAME,
        email: process.env.DEFAULT_ADMIN_EMAIL,
        password: process.env.DEFAULT_ADMIN_PASSWORD,
        role: ROLES.ADMIN,
      });

      console.log("✅ Default Admin Created from ENV");
    } else {
      console.log("ℹ Admin already exists");
    }
  } catch (error) {
    console.error("Admin seed error:", error.message);
  }
};

/* ==============================
   START SERVER AFTER DB READY
============================== */
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, async () => {
  console.log(`✓ Server running successfully on port ${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || "development"}`);

  // Create admin after server starts
  await createDefaultAdmin();
});

// Handle graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
    process.exit(0);
  });
});
