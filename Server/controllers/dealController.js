const Deal = require('../models/Deal');
const Lead = require('../models/Lead');

// @route  GET /api/deals
// @access Private
exports.getDeals = async (req, res, next) => {
  try {
    const { status, closedBy, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status)   filter.status = status;
    if (closedBy) filter.closedBy = closedBy;
    if (!['admin', 'manager'].includes(req.user.role)) {
      filter.closedBy = req.user._id;
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [deals, total] = await Promise.all([
      Deal.find(filter)
        .populate('lead', 'companyName contactName dealValue')
        .populate('closedBy', 'name email')
        .sort('-closedAt')
        .skip(skip)
        .limit(Number(limit)),
      Deal.countDocuments(filter),
    ]);

    res.status(200).json({ success: true, count: deals.length, total, data: deals });
  } catch (err) {
    next(err);
  }
};

// @route  POST /api/deals
// @access Private
exports.createDeal = async (req, res, next) => {
  try {
    req.body.closedBy = req.user._id;
    const deal = await Deal.create(req.body);

    // Update lead status to won/lost accordingly
    await Lead.findByIdAndUpdate(req.body.lead, {
      status: req.body.status,
      lostReason: req.body.lostReason || '',
    });

    res.status(201).json({ success: true, data: deal });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/deals/:id
// @access Private
exports.getDeal = async (req, res, next) => {
  try {
    const deal = await Deal.findById(req.params.id)
      .populate('lead', 'companyName contactName contactPhone city')
      .populate('closedBy', 'name email');
    if (!deal) return res.status(404).json({ success: false, message: 'Deal not found.' });
    res.status(200).json({ success: true, data: deal });
  } catch (err) {
    next(err);
  }
};
