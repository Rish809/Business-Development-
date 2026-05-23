const Lead = require('../models/Lead');
const Deal = require('../models/Deal');
const Communication = require('../models/Communication');
const User = require('../models/User');

// @route  GET /api/analytics/dashboard
// @access Private
exports.getDashboardStats = async (req, res, next) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

    const matchUser = ['admin', 'manager'].includes(req.user.role)
      ? {}
      : { assignedTo: req.user._id };

    const [
      totalLeads,
      leadsThisMonth,
      leadsLastMonth,
      pipelineByStage,
      revenueWon,
      revenueLastMonth,
      conversionData,
      sourceBreakdown,
      temperatureBreakdown,
      monthlyRevenueTrend,
      recentActivity,
    ] = await Promise.all([
      // Total leads
      Lead.countDocuments(matchUser),

      // New leads this month
      Lead.countDocuments({ ...matchUser, createdAt: { $gte: startOfMonth } }),

      // New leads last month
      Lead.countDocuments({ ...matchUser, createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),

      // Pipeline grouped by status with total deal value
      Lead.aggregate([
        { $match: { ...matchUser, status: { $nin: ['won', 'lost'] } } },
        { $group: { _id: '$status', count: { $sum: 1 }, totalValue: { $sum: '$dealValue' } } },
      ]),

      // Revenue won this month
      Deal.aggregate([
        { $match: { status: 'won', closedAt: { $gte: startOfMonth } } },
        { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
      ]),

      // Revenue won last month
      Deal.aggregate([
        { $match: { status: 'won', closedAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),

      // Conversion rate (won vs total)
      Lead.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),

      // Leads by source
      Lead.aggregate([
        { $group: { _id: '$source', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),

      // Leads by temperature
      Lead.aggregate([
        { $group: { _id: '$temperature', count: { $sum: 1 } } },
      ]),

      // Monthly revenue trend (last 6 months)
      Deal.aggregate([
        { $match: { status: 'won', closedAt: { $gte: new Date(now.getFullYear(), now.getMonth() - 5, 1) } } },
        {
          $group: {
            _id: { year: { $year: '$closedAt' }, month: { $month: '$closedAt' } },
            revenue: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
      ]),

      // Recent 5 communications
      Communication.find()
        .populate('lead', 'companyName')
        .populate('doneBy', 'name')
        .sort('-createdAt')
        .limit(5),
    ]);

    // Calculate conversion rate
    const total = conversionData.reduce((s, d) => s + d.count, 0);
    const won = conversionData.find((d) => d._id === 'won')?.count || 0;
    const conversionRate = total > 0 ? ((won / total) * 100).toFixed(1) : 0;

    // Revenue change %
    const thisMonthRevenue = revenueWon[0]?.total || 0;
    const lastMonthRevenue = revenueLastMonth[0]?.total || 0;
    const revenueChange = lastMonthRevenue > 0
      ? (((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100).toFixed(1)
      : 0;

    res.status(200).json({
      success: true,
      data: {
        summary: {
          totalLeads,
          leadsThisMonth,
          leadsGrowth: leadsLastMonth > 0
            ? (((leadsThisMonth - leadsLastMonth) / leadsLastMonth) * 100).toFixed(1)
            : 0,
          revenueWon: thisMonthRevenue,
          revenueChange: Number(revenueChange),
          dealsWon: revenueWon[0]?.count || 0,
          conversionRate: Number(conversionRate),
        },
        pipelineByStage,
        sourceBreakdown,
        temperatureBreakdown,
        monthlyRevenueTrend,
        recentActivity,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/analytics/pipeline-funnel
// @access Private
exports.getPipelineFunnel = async (req, res, next) => {
  try {
    const stages = ['new', 'contacted', 'qualified', 'proposal_sent', 'negotiation', 'won', 'lost'];
    const funnel = await Promise.all(
      stages.map(async (stage) => {
        const [count, value] = await Promise.all([
          Lead.countDocuments({ status: stage }),
          Lead.aggregate([
            { $match: { status: stage } },
            { $group: { _id: null, total: { $sum: '$dealValue' } } },
          ]),
        ]);
        return { stage, count, totalValue: value[0]?.total || 0 };
      })
    );
    res.status(200).json({ success: true, data: funnel });
  } catch (err) {
    next(err);
  }
};
