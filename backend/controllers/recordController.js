const Record = require('../models/Record');

// @desc    Get all records (with filters)
// @route   GET /api/records
// @access  Private (Analyst, Admin)
const getRecords = async (req, res) => {
  const { type, category, startDate, endDate, page = 1 } = req.query;
  const limit = req.query.limit || 10;

  // Build query
  const query = { status: 'active' };

  // Viewers explicitly only see data tagged directly to their ID
  if (req.user.role === 'Viewer') {
      query.assignedTo = req.user._id;
  }

  if (type) query.type = type;
  if (category) query.category = category;
  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;

  try {
    const records = await Record.find(query)
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email role');

    const total = await Record.countDocuments(query);

    res.json({
      records,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error retrieving records' });
  }
};

// @desc    Create a record
// @route   POST /api/records
// @access  Private (Admin)
const createRecord = async (req, res) => {
  const { amount, type, category, date, notes, assignedTo } = req.body;

  if (!amount || !type || !category) {
    return res.status(400).json({ message: 'Please provide amount, type, and category' });
  }

  try {
    const record = await Record.create({
      amount,
      type,
      category,
      date: date ? new Date(date) : Date.now(),
      notes,
      assignedTo: assignedTo || req.user._id,
      createdBy: req.user._id,
    });

    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: 'Invalid record data', error: err.message });
  }
};

// @desc    Update a record
// @route   PUT /api/records/:id
// @access  Private (Admin)
const updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record || record.status === 'deleted') {
      return res.status(404).json({ message: 'Record not found' });
    }

    const updatedRecord = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedRecord);
  } catch (err) {
    res.status(400).json({ message: 'Error updating record' });
  }
};

// @desc    Soft Delete a record
// @route   DELETE /api/records/:id
// @access  Private (Admin)
const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record || record.status === 'deleted') {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Soft delete
    record.status = 'deleted';
    await record.save();

    res.json({ message: 'Record removed successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting record' });
  }
};

module.exports = {
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord,
};
