import {
  getAllUsers,
  getUsersGroupedByRole,
} from "../services/adminService.js";

/**
 * Fetch all users (flat list)
 * Protected: ADMIN role (enforced at route level)
 */
export const fetchUsers = async (req, res) => {
  const users = await getAllUsers();
  res.status(200).json({ success: true, data: users });
};

/**
 * Fetch users grouped by their role/type
 * Returns an object where each key is a role and value is an array of users
 * Example: { admin: [...], user: [...] }
 */
export const fetchUsersByType = async (req, res) => {
  const grouped = await getUsersGroupedByRole();
  res.status(200).json({ success: true, data: grouped });
};
