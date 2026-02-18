import User from "../models/User.js";

export const getAllUsers = async () => {
  return User.find().select("-password");
};

/**
 * Get users grouped by role/type
 * Returns an object where keys are role names and values are arrays of users
 */
export const getUsersGroupedByRole = async () => {
  const users = await User.find().select("-password");

  // Group users by their `role` property
  const grouped = users.reduce((acc, user) => {
    const role = user.role || "unknown";
    if (!acc[role]) acc[role] = [];
    acc[role].push({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    });
    return acc;
  }, {});

  return grouped;
};
