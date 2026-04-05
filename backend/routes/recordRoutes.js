const express = require('express');
const router = express.Router();
const {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
} = require('../controllers/recordController');
const { protect } = require('../middlewares/authMiddleware');
const { requireRole } = require('../middlewares/roleMiddleware');

// All record routes require authentication
router.use(protect);

router.route('/')
  .get(requireRole('Analyst', 'Admin'), getRecords)
  .post(requireRole('Admin'), createRecord);

router.route('/:id')
  .put(requireRole('Admin'), updateRecord)
  .delete(requireRole('Admin'), deleteRecord);

module.exports = router;
