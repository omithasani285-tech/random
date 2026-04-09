const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const ErrorHandler = require('../utils/errorHandler');

// Create Review
exports.createReview = async (req, res, next) => {
  try {
    const { productId, rating, title, comment } = req.body;

    if (!productId || !rating || !title || !comment) {
      return next(new ErrorHandler('Please provide all required fields', 400));
    }

    if (rating < 1 || rating > 5) {
      return next(new ErrorHandler('Rating must be between 1 and 5', 400));
    }

    const product = await Product.findById(productId);
    if (!product) {
      return next(new ErrorHandler('Product not found', 404));
    }

    // Check if user has purchased this product
    const order = await Order.findOne({
      user: req.user.id,
      'orderItems.product': productId,
      orderStatus: { $in: ['delivered', 'completed'] }
    });

    const review = await Review.create({
      product: productId,
      user: req.user.id,
      rating,
      title,
      comment,
      verified: !!order
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review
    });
  } catch (error) {
    next(error);
  }
};

// Get Product Reviews
exports.getProductReviews = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { sort, page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;
    const sortBy = sort === 'helpful' ? { helpful: -1 } : { createdAt: -1 };

    const reviews = await Review.find({ product: productId })
      .populate('user', 'name avatar')
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    const totalReviews = await Review.countDocuments({ product: productId });

    res.status(200).json({
      success: true,
      totalReviews,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// Get User Reviews
exports.getUserReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ user: req.user.id })
      .populate('product', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// Update Review
exports.updateReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rating, title, comment } = req.body;

    let review = await Review.findById(id);

    if (!review) {
      return next(new ErrorHandler('Review not found', 404));
    }

    if (review.user.toString() !== req.user.id) {
      return next(new ErrorHandler('Not authorized to update this review', 403));
    }

    review = await Review.findByIdAndUpdate(
      id,
      { rating, title, comment },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      review
    });
  } catch (error) {
    next(error);
  }
};

// Delete Review
exports.deleteReview = async (req, res, next) => {
  try {
    const { id } = req.params;

    const review = await Review.findById(id);

    if (!review) {
      return next(new ErrorHandler('Review not found', 404));
    }

    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ErrorHandler('Not authorized to delete this review', 403));
    }

    await Review.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Mark Review as Helpful
exports.markHelpful = async (req, res, next) => {
  try {
    const { id } = req.params;

    const review = await Review.findByIdAndUpdate(
      id,
      { $inc: { helpful: 1 } },
      { new: true }
    );

    if (!review) {
      return next(new ErrorHandler('Review not found', 404));
    }

    res.status(200).json({
      success: true,
      message: 'Marked as helpful',
      review
    });
  } catch (error) {
    next(error);
  }
};
