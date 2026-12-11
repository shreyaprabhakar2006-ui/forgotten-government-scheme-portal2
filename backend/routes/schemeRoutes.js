const router = require('express').Router()
const { listSchemes, findEligible } = require('../controllers/schemeController')
router.get('/', listSchemes)
router.post('/eligible', findEligible)
module.exports = router
