import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlistStore } from '../context/store';
import ProductCard from '../components/ProductCard';
import { Heart } from 'lucide-react';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist } = useWishlistStore();

  return (
    <div className="wishlist-page container">
      <h1>My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <Heart size={64} />
          <h2>Your wishlist is empty</h2>
          <p>Save your favorite items for later</p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/products')}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-4">
          {wishlist.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
