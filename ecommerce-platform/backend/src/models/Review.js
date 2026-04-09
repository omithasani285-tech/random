const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.ObjectId,
      ref: 'Product',
      required: true
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    title: {
      type: String,
      required: true,
      maxLength: 100
    },
    comment: {
      type: String,
      required: true,
      minLength: [10, 'Review must be at least 10 characters long'],
      maxLength: [1000, 'Review cannot exceed 1000 characters']
    },
    verified: {
      type: Boolean,
      default: false
    },
    helpful: {
      type: Number,
      default: 0
    },
    images: [
      {
        url: String,
        publicId: String
      }
    ],
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Update product rating when review is saved
reviewSchema.post('save', async function () {
  const Product = mongoose.model('Product');
  const reviews = await mongoose.model('Review').find({ product: this.product });
  
  const avgRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  
  await Product.findByIdAndUpdate(this.product, {
    rating: Math.round(avgRating * 10) / 10,
    numOfReviews: reviews.length
  });
});

module.exports = mongoose.model('Review', reviewSchema);
