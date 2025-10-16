const express = require('express');
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { authMiddleware, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, authorizeRoles('admin'), getAllUsers); // Only Admin
router.get('/:id', authMiddleware, getUserById); // Self or Admin
router.put('/:id', authMiddleware, updateUser);  // Self or Admin
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteUser); // Only Admin

module.exports = router;
