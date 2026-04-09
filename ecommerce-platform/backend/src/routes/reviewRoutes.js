const express = require('express');
const router = express.Router();
const {
  createReview,
  getProductReviews,
  getUserReviews,
  updateReview,
  deleteReview,
  markHelpful
} = require('../controllers/reviewController');
const { isAuthenticated } = require('../middleware/auth');

// Public Routes
router.get('/product/:productId', getProductReviews);

// User Routes
router.post('/', isAuthenticated, createReview);
router.get('/user/my-reviews', isAuthenticated, getUserReviews);
router.put('/:id', isAuthenticated, updateReview);
router.delete('/:id', isAuthenticated, deleteReview);
router.post('/:id/helpful', isAuthenticated, markHelpful);

module.exports = router;
