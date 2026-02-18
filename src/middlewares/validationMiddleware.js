/**
 * Input Validation Middleware
 * Validates user input for various operations
 * Returns 400 Bad Request if validation fails
 */

/**
 * Validate User Registration Input
 * Checks for:
 * - name: Required, non-empty string
 * - email: Required, valid email format
 * - password: Required, minimum 6 characters
 */
export const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  // Validate name
  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return res.status(400).json({
      message: "Name is required and must be a non-empty string",
    });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({
      message: "Valid email address is required",
    });
  }

  // Validate password strength
  if (!password || password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters long",
    });
  }

  // All validations passed, proceed to next middleware
  next();
};

/**
 * Validate User Login Input
 * Checks for:
 * - email: Required, valid email format
 * - password: Required, non-empty
 */
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({
      message: "Valid email address is required",
    });
  }

  // Validate password is provided
  if (!password || password.length === 0) {
    return res.status(400).json({
      message: "Password is required",
    });
  }

  // All validations passed, proceed to next middleware
  next();
};

/**
 * Validate Refresh Token Input
 * Checks for:
 * - refreshToken: Required, non-empty string
 */
export const validateRefreshToken = (req, res, next) => {
  const { refreshToken } = req.body;

  if (
    !refreshToken ||
    typeof refreshToken !== "string" ||
    refreshToken.trim().length === 0
  ) {
    return res.status(400).json({
      message: "Refresh token is required",
    });
  }

  // All validations passed, proceed to next middleware
  next();
};
