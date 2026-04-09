import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { productAPI, reviewAPI } from '../api/api';
import { useCartStore } from '../context/store';
import { Star, ShoppingCart, Heart, Minus, Plus } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: ''
  });

  const { addItem } = useCartStore();

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(id);
      setProduct(response.data.product);

      // Load reviews
      const reviewsResponse = await reviewAPI.getProductReviews(id, { limit: 5 });
      setReviews(reviewsResponse.data.reviews);
    } catch (error) {
      toast.error('Failed to load product');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success('Added to cart!');
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await reviewAPI.create({ productId: id, ...newReview });
      toast.success('Review submitted successfully');
      setNewReview({ rating: 5, title: '', comment: '' });
      loadProduct();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: '60px 0' }}>
        <h2>Product not found</h2>
      </div>
    );
  }

  return (
    <div className="product-details container">
      <div className="product-grid">
        {/* Images */}
        <div className="product-images">
          <div className="main-image">
            {product.images && product.images[activeImage] && (
              <img src={product.images[activeImage].url} alt={product.name} />
            )}
          </div>
          {product.images && product.images.length > 1 && (
            <div className="thumbnail-images">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img.url}
                  alt={`${product.name} ${idx}`}
                  className={activeImage === idx ? 'active' : ''}
                  onClick={() => setActiveImage(idx)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="product-details-info">
          <h1>{product.name}</h1>

          <div className="rating">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={20}
                className={i < Math.round(product.rating) ? 'filled' : ''}
              />
            ))}
            <span>({product.numOfReviews} reviews)</span>
          </div>

          <div className="price-section">
            {product.discountPrice ? (
              <>
                <span className="original-price">${product.price}</span>
                <span className="sale-price">${product.discountPrice}</span>
                <span className="discount-percent">
                  {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                </span>
              </>
            ) : (
              <span className="sale-price">${product.price}</span>
            )}
          </div>

          <p className="description">{product.description}</p>

          {/* Stock Status */}
          <div className="stock-status">
            {product.stock > 0 ? (
              <span className="in-stock">✓ In Stock ({product.stock} available)</span>
            ) : (
              <span className="out-of-stock">✗ Out of Stock</span>
            )}
          </div>

          {/* Quantity & Actions */}
          {product.stock > 0 && (
            <>
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus size={20} />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max={product.stock}
                />
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>
                  <Plus size={20} />
                </button>
              </div>

              <div className="product-actions">
                <button className="btn btn-primary" onClick={handleAddToCart}>
                  <ShoppingCart size={20} /> Add to Cart
                </button>
                <button className="btn btn-outline">
                  <Heart size={20} /> Add to Wishlist
                </button>
              </div>
            </>
          )}

          {/* Shipping & Returns */}
          <div className="shipping-info">
            <div className="info-item">
              <span className="icon">🚚</span>
              <span>Free shipping on orders over $50</span>
            </div>
            <div className="info-item">
              <span className="icon">↩️</span>
              <span>30-day return policy</span>
            </div>
            <div className="info-item">
              <span className="icon">✓</span>
              <span>Buyer protection guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h2>Reviews & Ratings</h2>

        {/* Existing Reviews */}
        <div className="existing-reviews">
          {reviews.length > 0 ? (
            reviews.map(review => (
              <div key={review._id} className="review-item">
                <div className="review-header">
                  <div>
                    <h4>{review.title}</h4>
                    <div className="review-rating">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < review.rating ? 'filled' : ''}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="review-date">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="review-comment">{review.comment}</p>
                <div className="review-footer">
                  <span className="reviewer">{review.user.name}</span>
                  {review.verified && <span className="verified">✓ Verified Purchase</span>}
                </div>
              </div>
            ))
          ) : (
            <p>No reviews yet. Be the first to review!</p>
          )}
        </div>

        {/* Add Review Form */}
        <div className="add-review-form">
          <h3>Leave a Review</h3>
          <form onSubmit={handleSubmitReview}>
            <div className="form-group">
              <label>Rating</label>
              <select
                value={newReview.rating}
                onChange={(e) =>
                  setNewReview({ ...newReview, rating: parseInt(e.target.value) })
                }
              >
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num} Stars</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Review Title</label>
              <input
                type="text"
                value={newReview.title}
                onChange={(e) =>
                  setNewReview({ ...newReview, title: e.target.value })
                }
                placeholder="Summary of your review"
                required
              />
            </div>

            <div className="form-group">
              <label>Your Review</label>
              <textarea
                value={newReview.comment}
                onChange={(e) =>
                  setNewReview({ ...newReview, comment: e.target.value })
                }
                placeholder="Share your experience with this product"
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
