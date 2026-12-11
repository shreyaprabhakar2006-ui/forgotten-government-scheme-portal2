const Scheme = require('../models/Scheme')
const demoSchemes = [
  { id: 'demo-pmkisan', schemeName: 'PM-KISAN (example listing)', category: 'Farmers', description: 'A central sector income-support scheme for eligible landholding farmer families. Check current rules and exclusions.', eligibilitySummary: 'Eligible farmer families; conditions and exclusions apply', eligibility: 'Refer to the official PM-KISAN guidelines for current eligibility, land records and exclusions.', benefits: 'Benefit amount and instalment rules are subject to current official guidelines.', occupations: ['Farmer'], states: ['All India'], officialLink: 'https://pmkisan.gov.in/' },
  { id: 'demo-ayushman', schemeName: 'Ayushman Bharat PM-JAY (example listing)', category: 'Healthcare', description: 'A publicly funded health assurance programme for eligible families.', eligibilitySummary: 'Eligibility determined using official beneficiary criteria', eligibility: 'Check beneficiary eligibility through the official portal or authorised channel.', benefits: 'Health cover as defined by the current programme guidelines.', occupations: [], states: ['All India'], officialLink: 'https://pmjay.gov.in/' },
  { id: 'demo-scholarship', schemeName: 'National Scholarship Portal (directory)', category: 'Students', description: 'A portal listing multiple scholarship opportunities from central and state agencies.', eligibilitySummary: 'Varies by scholarship', eligibility: 'Each scholarship has its own income, course, institution and category requirements.', benefits: 'Varies by scholarship.', occupations: ['Student'], states: ['All India'], officialLink: 'https://scholarships.gov.in/' }
]
exports.listSchemes = async (_req, res) => {
  try {
    if (process.env.MONGO_URI) {
      const schemes = await Scheme.find().sort({ schemeName: 1 }).lean()
      if (schemes.length) return res.json(schemes)
    }
    return res.json(demoSchemes)
  } catch (error) { return res.status(500).json({ message: 'Unable to load schemes' }) }
}
exports.findEligible = async (req, res) => {
  const { occupation, state } = req.body || {}
  try {
    let schemes
    if (process.env.MONGO_URI) schemes = await Scheme.find().lean()
    else schemes = demoSchemes
    const matches = schemes.filter(s =>
      (!occupation || !s.occupations?.length || s.occupations.includes(occupation)) &&
      (!state || !s.states?.length || s.states.includes(state) || s.states.includes('All India'))
    )
    return res.json({ note: 'Indicative matches only. Verify all criteria with the official scheme authority.', schemes: matches })
  } catch (error) { return res.status(500).json({ message: 'Unable to check schemes' }) }
}
