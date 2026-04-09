import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { cartAPI } from '../api/api';
import { useCartStore, useAuthStore } from '../context/store';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const Cart = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const { items, setCart, removeItem, updateQuantity, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      if (isAuthenticated) {
        const response = await cartAPI.getCart();
        setCart(response.data.cart);
      }
    } catch (error) {
      console.log('No cart data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, quantity) => {
    try {
      updateQuantity(productId, quantity);
      if (isAuthenticated) {
        await cartAPI.updateItem(productId, { quantity });
      }
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      removeItem(productId);
      if (isAuthenticated) {
        await cartAPI.removeItem(productId);
      }
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const calculateTotal = () => {
    return items.reduce(
      (total, item) =>
        total + (item.product.discountPrice || item.product.price) * item.quantity,
      0
    );
  };

  const calculateTax = () => {
    return calculateTotal() * 0.1;
  };

  const calculateShipping = () => {
    return calculateTotal() > 50 ? 0 : 10;
  };

  const total = calculateTotal();
  const tax = calculateTax();
  const shipping = calculateShipping();
  const grandTotal = total + tax + shipping;

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={64} />
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart to get started!</p>
          <Link to="/products" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-content grid grid-2">
          {/* Cart Items */}
          <div className="cart-items">
            {items.map(item => (
              <div key={item.product._id} className="cart-item">
                <img
                  src={item.product.images?.[0]?.url || 'https://via.placeholder.com/100'}
                  alt={item.product.name}
                  className="item-image"
                />

                <div className="item-details">
                  <h3>{item.product.name}</h3>
                  <p className="item-price">
                    ${item.product.discountPrice || item.product.price}
                  </p>
                </div>

                <div className="quantity-control">
                  <button onClick={() => handleUpdateQuantity(item.product._id, item.quantity - 1)}>
                    −
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      handleUpdateQuantity(item.product._id, parseInt(e.target.value) || 1)
                    }
                    min="1"
                  />
                  <button onClick={() => handleUpdateQuantity(item.product._id, item.quantity + 1)}>
                    +
                  </button>
                </div>

                <div className="item-subtotal">
                  ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                </div>

                <button
                  className="remove-btn"
                  onClick={() => handleRemoveItem(item.product._id)}
                  title="Remove item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-item">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="summary-item">
              <span>Tax (10%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="summary-item">
              <span>Shipping:</span>
              <span>${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>

            {shipping === 0 && (
              <p className="free-shipping-msg">✓ Free shipping eligible!</p>
            )}

            <div className="summary-total">
              <span>Total:</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            <button
              className="btn btn-primary"
              onClick={() => navigate('/checkout')}
              style={{ width: '100%', marginTop: '20px' }}
            >
              Proceed to Checkout <ArrowRight size={20} />
            </button>

            <Link
              to="/products"
              className="btn btn-outline"
              style={{ width: '100%', marginTop: '10px' }}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
