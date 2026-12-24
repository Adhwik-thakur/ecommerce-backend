const express = require('express');
const router = express.Router();
const { placeOrder, getOrders } = require('../controllers/orderController');
const { checkToken } = require('../middleware/authMiddleware');

router.post('/orders', checkToken, placeOrder);
router.get('/orders', checkToken, getOrders);

module.exports = router;