const { checkToken, isAdmin } = require('../middleware/authMiddleware');
const express = require('express');
const router = express.Router();
const { createProduct, getProducts, deleteProduct } = require('../controllers/productController');
router.post('/products', checkToken, isAdmin, createProduct);
router.get('/products', getProducts);
router.delete('/products/:id', checkToken, isAdmin, deleteProduct);
module.exports = router;