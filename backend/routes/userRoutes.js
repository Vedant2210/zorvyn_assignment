const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUsers, updateUserRole } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');
const { requireRole } = require('../middlewares/roleMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);

// Admin only routes
router.get('/', protect, requireRole('Admin'), getUsers);
router.put('/:id/role', protect, requireRole('Admin'), updateUserRole);

module.exports = router;
