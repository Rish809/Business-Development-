const Lead = require('../models/Lead');

// @route  GET /api/leads
// @access Private
exports.getLeads = async (req, res, next) => {
  try {
    const { status, temperature, source, assignedTo, search, page = 1, limit = 20, sort = '-createdAt' } = req.query;

    const filter = {};

    // Non-admins see only their own leads
    if (!['admin', 'manager'].includes(req.user.role)) {
      filter.assignedTo = req.user._id;
    } else if (assignedTo) {
      filter.assignedTo = assignedTo;
    }

    if (status)      filter.status = status;
    if (temperature) filter.temperature = temperature;
    if (source)      filter.source = source;
    if (search)      filter.$text = { $search: search };

    const skip = (Number(page) - 1) * Number(limit);

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .populate('assignedTo', 'name email role')
        .populate('createdBy', 'name')
        .sort(sort)
        .skip(skip)
        .limit(Number(limit)),
      Lead.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: leads.length,
      total,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      data: leads,
    });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/leads/:id
// @access Private
exports.getLead = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('assignedTo', 'name email phone role')
      .populate('createdBy', 'name')
      .populate('statusHistory.changedBy', 'name');

    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });
    res.status(200).json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
};

// @route  POST /api/leads
// @access Private
exports.createLead = async (req, res, next) => {
  try {
    req.body.createdBy = req.user._id;
    if (!req.body.assignedTo) req.body.assignedTo = req.user._id;

    const lead = await Lead.create(req.body);
    res.status(201).json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
};

// @route  PUT /api/leads/:id
// @access Private
exports.updateLead = async (req, res, next) => {
  try {
    let lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });

    // Track status change in history
    if (req.body.status && req.body.status !== lead.status) {
      lead.statusHistory.push({
        status: req.body.status,
        changedBy: req.user._id,
        note: req.body.statusNote || '',
      });
    }

    Object.assign(lead, req.body);
    await lead.save();

    res.status(200).json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
};

// @route  DELETE /api/leads/:id
// @access Private (admin/manager only)
exports.deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });
    res.status(200).json({ success: true, message: 'Lead deleted successfully.' });
  } catch (err) {
    next(err);
  }
};

// @route  PATCH /api/leads/:id/status
// @access Private
exports.updateLeadStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found.' });

    lead.statusHistory.push({ status, changedBy: req.user._id, note: note || '' });
    lead.status = status;
    await lead.save();

    res.status(200).json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
};
