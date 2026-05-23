const router = require('express').Router();
const { getCommunications, createCommunication, deleteCommunication } = require('../controllers/communicationController');
const { protect } = require('../middleware/auth');
router.use(protect);
router.route('/').get(getCommunications).post(createCommunication);
router.route('/:id').delete(deleteCommunication);
module.exports = router;
