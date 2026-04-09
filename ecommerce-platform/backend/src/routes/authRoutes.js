const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  addToWishlist,
  removeFromWishlist,
  getWishlist
} = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/auth');

// Auth Routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Protected Routes
router.get('/profile', isAuthenticated, getUserProfile);
router.put('/profile', isAuthenticated, updateUserProfile);

// Wishlist Routes
router.post('/wishlist', isAuthenticated, addToWishlist);
router.delete('/wishlist/:productId', isAuthenticated, removeFromWishlist);
router.get('/wishlist', isAuthenticated, getWishlist);

module.exports = router;
