const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getOrderDetails,
  getAllOrders,
  updateOrderStatus,
  cancelOrder
} = require('../controllers/orderController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// User Routes
router.post('/', isAuthenticated, createOrder);
router.get('/', isAuthenticated, getUserOrders);
router.get('/:id', isAuthenticated, getOrderDetails);
router.put('/:id/cancel', isAuthenticated, cancelOrder);

// Admin Routes
router.get('/admin/all', isAuthenticated, isAdmin, getAllOrders);
router.put('/admin/:id/status', isAuthenticated, isAdmin, updateOrderStatus);

module.exports = router;
