const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema(
  {
    lead:        { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true },
    closedBy:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount:      { type: Number, required: true },
    status:      { type: String, enum: ['won', 'lost'], required: true },
    closedAt:    { type: Date, default: Date.now },
    description: { type: String, default: '' },
    product:     { type: String, default: '' },
    paymentTerms:{ type: String, enum: ['immediate', 'net_30', 'net_60', 'net_90'], default: 'net_30' },
    lostReason:  { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Deal', dealSchema);
