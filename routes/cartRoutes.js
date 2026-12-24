const express = require('express');
const router = express.Router();
const { addToCart, getCart } = require('../controllers/cartController');
const { checkToken } = require('../middleware/authMiddleware');

router.post('/cart', checkToken, addToCart);
router.get('/cart', checkToken, getCart);

module.exports = router;