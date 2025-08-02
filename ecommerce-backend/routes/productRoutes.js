const express = require('express');
const {
  getAllProducts, getProductById,
  createProduct, updateProduct, deleteProduct
} = require('../controllers/productController');

const { authMiddleware, isAdmin } = require('../middlewares/auth');
const router = express.Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', authMiddleware, isAdmin, createProduct);
router.put('/:id', authMiddleware, isAdmin, updateProduct);
router.delete('/:id', authMiddleware, isAdmin, deleteProduct);

module.exports = router;
