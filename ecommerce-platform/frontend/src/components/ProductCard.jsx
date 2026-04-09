import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import '../styles/productCard.css';

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-image">
        {product.images && product.images[0] && (
          <img
            src={product.images[0].url}
            alt={product.name}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/250x250?text=Product';
            }}
          />
        )}
        {discount > 0 && <span className="discount-badge">{discount}% OFF</span>}
      </Link>

      <div className="product-info">
        <Link to={`/product/${product._id}`} className="product-name">
          <h3>{product.name}</h3>
        </Link>

        <div className="rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < Math.round(product.rating) ? 'filled' : ''}
              />
            ))}
          </div>
          <span className="reviews-count">({product.numOfReviews})</span>
        </div>

        <div className="price">
          {product.discountPrice ? (
            <>
              <span className="original-price">${product.price}</span>
              <span className="sale-price">${product.discountPrice}</span>
            </>
          ) : (
            <span className="sale-price">${product.price}</span>
          )}
        </div>

        <p className="description">{product.description.substring(0, 80)}...</p>

        <div className="product-actions">
          <button
            className="btn btn-primary"
            onClick={() => onAddToCart?.(product)}
          >
            <ShoppingCart size={18} /> Add
          </button>
          <button
            className="btn-wishlist"
            onClick={() => onAddToWishlist?.(product)}
            title="Add to wishlist"
          >
            <Heart size={20} />
          </button>
        </div>

        {product.stock > 0 ? (
          <p className="stock">
            {product.stock <= 10 && product.stock > 0 ? (
              <span className="low-stock">Only {product.stock} left!</span>
            ) : (
              <span className="in-stock">In Stock</span>
            )}
          </p>
        ) : (
          <p className="out-of-stock">Out of Stock</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
