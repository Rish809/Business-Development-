const router = require('express').Router();
const { getDashboardStats, getPipelineFunnel } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');
router.use(protect);
router.get('/dashboard',      getDashboardStats);
router.get('/pipeline-funnel', getPipelineFunnel);
module.exports = router;
