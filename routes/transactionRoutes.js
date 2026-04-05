const { transactionCreate, getTransaction, updateTransaction, deleteTransaction } = require('../controllers/transactionController');
const verifyToken = require('../middleware/authMiddleware');

const router = require('express').Router();

router.post('/', verifyToken, transactionCreate);
router.get('/', verifyToken, getTransaction);
router.put('/:id', verifyToken, updateTransaction);
router.delete('/:id', verifyToken, deleteTransaction);

module.exports = router;