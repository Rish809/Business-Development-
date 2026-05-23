const router = require('express').Router();
const { getTeamMembers, getMember, updateMember, getTeamPerformance } = require('../controllers/teamController');
const { protect, authorize } = require('../middleware/auth');
router.use(protect);
router.get('/',            authorize('admin', 'manager'), getTeamMembers);
router.get('/performance', authorize('admin', 'manager'), getTeamPerformance);
router.route('/:id')
  .get(getMember)
  .put(authorize('admin'), updateMember);
module.exports = router;
