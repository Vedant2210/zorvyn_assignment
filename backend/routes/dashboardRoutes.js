const express = require('express');
const router = express.Router();
const { getSummary, getRecentActivity } = require('../controllers/dashboardController');
const { protect } = require('../middlewares/authMiddleware');
const { requireRole } = require('../middlewares/roleMiddleware');

// Dashboard access requires Viewer, Analyst or Admin role
router.use(protect, requireRole('Viewer', 'Analyst', 'Admin'));

router.get('/summary', getSummary);
router.get('/recent', getRecentActivity);

module.exports = router;
