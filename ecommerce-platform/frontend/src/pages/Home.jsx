import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { productAPI } from '../api/api';
import { useCartStore, useWishlistStore } from '../context/store';
import ProductCard from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { addToWishlist } = useWishlistStore();

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const response = await productAPI.getFeatured();
        setFeatured(response.data.products);
      } catch (error) {
        toast.error('Failed to load featured products');
      } finally {
        setLoading(false);
      }
    };

    loadFeatured();
  }, []);

  const handleAddToCart = (product) => {
    addItem(product, 1);
    toast.success('Added to cart!');
  };

  const handleAddToWishlist = (product) => {
    addToWishlist(product);
    toast.success('Added to wishlist!');
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to ShopHub</h1>
            <p>Discover amazing products at unbeatable prices</p>
            <Link to="/products" className="btn btn-primary">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="grid grid-4">
            {['Electronics', 'Fashion', 'Home', 'Sports'].map(category => (
              <Link
                key={category}
                to={`/products?category=${category}`}
                className="category-card"
              >
                <div className="category-icon"></div>
                <h3>{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <Link to="/products">
              View All <ChevronRight size={20} />
            </Link>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="grid grid-4">
              {featured.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="grid grid-3">
            <div className="feature-card">
              <h3>🚚 Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div className="feature-card">
              <h3>💳 Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
            <div className="feature-card">
              <h3>↩️ Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
