const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductDetails,
  getFeaturedProducts,
  searchProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { isAuthenticated, isAdmin, authorize } = require('../middleware/auth');

// Public Routes
router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/search', searchProducts);
router.get('/category/:category', getProductsByCategory);
router.get('/:id', getProductDetails);

// Admin Routes
router.post('/', isAuthenticated, authorize('admin', 'seller'), createProduct);
router.put('/:id', isAuthenticated, authorize('admin', 'seller'), updateProduct);
router.delete('/:id', isAuthenticated, isAdmin, deleteProduct);

module.exports = router;
