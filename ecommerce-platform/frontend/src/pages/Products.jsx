import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { productAPI } from '../api/api';
import { useCartStore, useWishlistStore } from '../context/store';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown } from 'lucide-react';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'All',
    sort: searchParams.get('sort') || 'newest',
    page: 1
  });

  const { addItem } = useCartStore();
  const { addToWishlist } = useWishlistStore();

  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Sports', 'Books', 'Toys'];

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const params = {
        search: filters.search || undefined,
        category: filters.category === 'All' ? undefined : filters.category,
        sort: filters.sort,
        page: filters.page,
        limit: 12
      };

      const response = await productAPI.getAll(params);
      setProducts(response.data.products);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  const handleAddToCart = (product) => {
    addItem(product, 1);
    toast.success('Added to cart!');
  };

  const handleAddToWishlist = (product) => {
    addToWishlist(product);
    toast.success('Added to wishlist!');
  };

  return (
    <div className="products-page container">
      <h1>Our Products</h1>

      <div className="products-wrapper">
        {/* Filters Sidebar */}
        <aside className={`filters-sidebar ${showFilters ? 'active' : ''}`}>
          <h3>
            <Filter size={20} /> Filters
          </h3>

          {/* Search */}
          <div className="filter-group">
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="text"
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              style={{ margin: 0 }}
            />
          </div>

          {/* Category */}
          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              style={{ margin: 0 }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={filters.sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              style={{ margin: 0 }}
            >
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="products-content">
          <div className="products-header">
            <p>{products.length} products found</p>
            <button
              className="show-filters-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} /> Filters <ChevronDown size={20} />
            </button>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-3">
              {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
