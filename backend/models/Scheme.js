const mongoose = require('mongoose')
const schemeSchema = new mongoose.Schema({
  schemeName: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'General' },
  eligibility: { type: String, default: '' },
  eligibilitySummary: { type: String, default: 'Check official criteria' },
  benefits: { type: String, default: '' },
  occupations: [{ type: String }],
  states: [{ type: String }],
  officialLink: { type: String, default: '' },
  lastVerified: { type: Date }
}, { timestamps: true })
module.exports = mongoose.models.Scheme || mongoose.model('Scheme', schemeSchema)
