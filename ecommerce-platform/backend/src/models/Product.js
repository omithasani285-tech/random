const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter product name'],
      trim: true,
      maxLength: [200, 'Product name cannot exceed 200 characters']
    },
    description: {
      type: String,
      required: [true, 'Please enter product description'],
      minLength: [10, 'Product description should be at least 10 characters']
    },
    price: {
      type: Number,
      required: [true, 'Please enter product price'],
      maxLength: [8, 'Price cannot exceed 8 figures'],
      default: 0
    },
    discountPrice: {
      type: Number,
      default: 0
    },
    category: {
      type: String,
      required: [true, 'Please select category'],
      enum: ['Electronics', 'Fashion', 'Home', 'Sports', 'Books', 'Toys', 'Other']
    },
    stock: {
      type: Number,
      required: [true, 'Please enter product stock'],
      maxLength: [4, 'Stock cannot exceed 9999'],
      default: 0
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    numOfReviews: {
      type: Number,
      default: 0
    },
    reviews: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'Review'
      }
    ],
    images: [
      {
        url: String,
        publicId: String
      }
    ],
    seller: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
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

// Create text index for search
productSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
