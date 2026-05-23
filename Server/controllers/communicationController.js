const Communication = require('../models/Communication');

// @route  GET /api/communications?lead=:leadId
// @access Private
exports.getCommunications = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.lead)   filter.lead = req.query.lead;
    if (req.query.doneBy) filter.doneBy = req.query.doneBy;
    if (req.query.type)   filter.type = req.query.type;

    const comms = await Communication.find(filter)
      .populate('doneBy', 'name role')
      .populate('lead', 'companyName contactName')
      .sort('-scheduledAt')
      .limit(50);

    res.status(200).json({ success: true, count: comms.length, data: comms });
  } catch (err) {
    next(err);
  }
};

// @route  POST /api/communications
// @access Private
exports.createCommunication = async (req, res, next) => {
  try {
    req.body.doneBy = req.user._id;
    const comm = await Communication.create(req.body);

    // Auto-update lead's nextFollowUp if provided
    if (req.body.nextActionDate) {
      const Lead = require('../models/Lead');
      await Lead.findByIdAndUpdate(req.body.lead, { nextFollowUp: req.body.nextActionDate });
    }

    res.status(201).json({ success: true, data: comm });
  } catch (err) {
    next(err);
  }
};

// @route  DELETE /api/communications/:id
// @access Private
exports.deleteCommunication = async (req, res, next) => {
  try {
    await Communication.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Communication log deleted.' });
  } catch (err) {
    next(err);
  }
};
