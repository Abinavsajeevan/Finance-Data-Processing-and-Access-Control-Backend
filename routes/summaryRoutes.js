const router = require('express').Router();
const getSummary = require('../controllers/summaryController');
const verifyToken = require('../middleware/authMiddleware');



router.get('/summary', verifyToken, getSummary);

module.exports = router;