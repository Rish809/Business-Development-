const User = require('../models/User');
const Lead = require('../models/Lead');
const Deal = require('../models/Deal');

// @route  GET /api/team
// @access Private (admin/manager)
exports.getTeamMembers = async (req, res, next) => {
  try {
    const members = await User.find({ isActive: true }).select('-password').sort('name');
    res.status(200).json({ success: true, count: members.length, data: members });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/team/:id
// @access Private
exports.getMember = async (req, res, next) => {
  try {
    const member = await User.findById(req.params.id).select('-password');
    if (!member) return res.status(404).json({ success: false, message: 'User not found.' });
    res.status(200).json({ success: true, data: member });
  } catch (err) {
    next(err);
  }
};

// @route  PUT /api/team/:id
// @access Private (admin only)
exports.updateMember = async (req, res, next) => {
  try {
    // Prevent password change via this route
    delete req.body.password;
    const member = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    }).select('-password');
    if (!member) return res.status(404).json({ success: false, message: 'User not found.' });
    res.status(200).json({ success: true, data: member });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/team/performance
// @access Private (admin/manager)
exports.getTeamPerformance = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const now = new Date();
    const startDate = new Date(year || now.getFullYear(), (month || now.getMonth() + 1) - 1, 1);
    const endDate   = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0, 23, 59, 59);

    const members = await User.find({ isActive: true }).select('name email role target');

    const performance = await Promise.all(
      members.map(async (member) => {
        const [leadsAssigned, leadsWon, dealsData] = await Promise.all([
          Lead.countDocuments({ assignedTo: member._id, createdAt: { $gte: startDate, $lte: endDate } }),
          Lead.countDocuments({ assignedTo: member._id, status: 'won', updatedAt: { $gte: startDate, $lte: endDate } }),
          Deal.aggregate([
            { $match: { closedBy: member._id, status: 'won', closedAt: { $gte: startDate, $lte: endDate } } },
            { $group: { _id: null, totalRevenue: { $sum: '$amount' }, count: { $sum: 1 } } },
          ]),
        ]);

        const revenue = dealsData[0]?.totalRevenue || 0;
        const dealsWon = dealsData[0]?.count || 0;
        const conversionRate = leadsAssigned > 0 ? ((leadsWon / leadsAssigned) * 100).toFixed(1) : 0;
        const targetAchieved = member.target.monthly > 0 ? ((revenue / member.target.monthly) * 100).toFixed(1) : 0;

        return {
          member: { _id: member._id, name: member.name, email: member.email, role: member.role },
          leadsAssigned,
          leadsWon,
          dealsWon,
          revenue,
          conversionRate: Number(conversionRate),
          targetAchieved: Number(targetAchieved),
          monthlyTarget: member.target.monthly,
        };
      })
    );

    // Sort by revenue desc
    performance.sort((a, b) => b.revenue - a.revenue);
    res.status(200).json({ success: true, data: performance });
  } catch (err) {
    next(err);
  }
};
