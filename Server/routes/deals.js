// deals.js
const router = require('express').Router();
const { getDeals, createDeal, getDeal } = require('../controllers/dealController');
const { protect } = require('../middleware/auth');
router.use(protect);
router.route('/').get(getDeals).post(createDeal);
router.route('/:id').get(getDeal);
module.exports = router;
