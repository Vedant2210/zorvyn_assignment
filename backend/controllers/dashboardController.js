const Record = require('../models/Record');
const mongoose = require('mongoose');

// @desc    Get dashboard summary statistics
// @route   GET /api/dashboard/summary
// @access  Private (Analyst, Admin)
const getSummary = async (req, res) => {
  try {
    const matchQuery = { status: 'active' };
    
    // Scoped pipeline constraints
    if (req.user.role === 'Viewer') {
        matchQuery.assignedTo = req.user._id;
    }

    // Basic aggregation: total income, total expense, net
    const totals = await Record.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$type',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      }
    ]);

    let income = 0;
    let expense = 0;
    let totalRecords = 0;

    totals.forEach(t => {
      if (t._id === 'income') income = t.totalAmount;
      if (t._id === 'expense') expense = t.totalAmount;
      totalRecords += t.count;
    });
    
    const avgValue = totalRecords > 0 ? (income + expense) / totalRecords : 0;

    // Category breakdown for expenses
    const expenseByCategory = await Record.aggregate([
      { $match: { ...matchQuery, type: 'expense' } },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' }
        }
      },
      { $sort: { total: -1 } }
    ]);

    // Category breakdown for incomes
    const incomeByCategory = await Record.aggregate([
      { $match: { ...matchQuery, type: 'income' } },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' }
        }
      },
      { $sort: { total: -1 } }
    ]);

    // Time-Series (Monthly Spread)
    const monthlyTrends = await Record.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: { month: { $month: '$date' }, year: { $year: '$date' } },
          incomeAccumulator: { 
            $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] } 
          },
          expenseAccumulator: { 
            $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] } 
          }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense,
      expenseByCategory,
      incomeByCategory,
      monthlyTrends,
      volumeStats: {
        totalRecords,
        avgValue
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error generating summary' });
  }
};

// @desc    Get recent activity
// @route   GET /api/dashboard/recent
// @access  Private (Analyst, Admin)
const getRecentActivity = async (req, res) => {
  try {
    const query = { status: 'active' };
    if (req.user.role === 'Viewer') {
       query.assignedTo = req.user._id;
    }

    const recentRecords = await Record.find(query)
      .sort({ date: -1 })
      .limit(5)
      .populate('createdBy', 'name')
      .populate('assignedTo', 'name');

    res.json(recentRecords);
  } catch (err) {
    res.status(500).json({ message: 'Server error retrieving recent activity' });
  }
};

module.exports = {
  getSummary,
  getRecentActivity
};
