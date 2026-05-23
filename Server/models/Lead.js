const mongoose = require('mongoose')

const leadSchema = new mongoose.Schema(
  {
    name: String,
    company: String,
    status: String,
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Lead', leadSchema)
