const mongoose = require('mongoose');

const communicationSchema = new mongoose.Schema(
  {
    lead:       { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true },
    doneBy:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['call', 'email', 'meeting', 'whatsapp', 'site_visit', 'demo'],
      required: true,
    },
    direction:  { type: String, enum: ['inbound', 'outbound'], default: 'outbound' },
    subject:    { type: String, default: '' },
    notes:      { type: String, required: true },
    outcome: {
      type: String,
      enum: ['interested', 'not_interested', 'follow_up', 'demo_scheduled', 'proposal_requested', 'no_answer', 'other'],
      default: 'follow_up',
    },
    duration:   { type: Number, default: 0 },           // in minutes
    scheduledAt:{ type: Date, default: Date.now },
    nextAction: { type: String, default: '' },
    nextActionDate: { type: Date },
  },
  { timestamps: true }
);

communicationSchema.index({ lead: 1, createdAt: -1 });

module.exports = mongoose.model('Communication', communicationSchema);
