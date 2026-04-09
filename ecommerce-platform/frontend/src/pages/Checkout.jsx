import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { orderAPI } from '../api/api';
import { useCartStore, useAuthStore } from '../context/store';
import { CreditCard, Truck } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phoneNumber: ''
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const calculateTotal = () => {
    return items.reduce(
      (total, item) =>
        total + (item.product.discountPrice || item.product.price) * item.quantity,
      0
    );
  };

  const itemsPrice = calculateTotal();
  const taxPrice = itemsPrice * 0.1;
  const shippingPrice = itemsPrice > 50 ? 0 : 10;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        orderItems: items.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          price: item.product.discountPrice || item.product.price
        })),
        shippingInfo,
        paymentInfo: {
          method: 'card',
          status: 'pending'
        },
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice
      };

      await orderAPI.create(orderData);
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page container">
      <h1>Checkout</h1>

      <div className="checkout-grid grid grid-2">
        {/* Checkout Form */}
        <div className="checkout-form">
          {/* Shipping Address */}
          <section className="checkout-section">
            <h2><Truck size={24} /> Shipping Address</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  value={shippingInfo.street}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, street: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    value={shippingInfo.city}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, city: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    value={shippingInfo.state}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, state: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Zip Code *</label>
                  <input
                    type="text"
                    value={shippingInfo.zipCode}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, zipCode: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Country *</label>
                  <input
                    type="text"
                    value={shippingInfo.country}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, country: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  value={shippingInfo.phoneNumber}
                  onChange={(e) =>
                    setShippingInfo({ ...shippingInfo, phoneNumber: e.target.value })
                  }
                  required
                />
              </div>
            </form>
          </section>

          {/* Payment Method */}
          <section className="checkout-section">
            <h2><CreditCard size={24} /> Payment Method</h2>
            <div className="payment-options">
              <label className="payment-option active">
                <input type="radio" name="payment" defaultChecked />
                <span>💳 Credit/Debit Card</span>
              </label>
              <label className="payment-option">
                <input type="radio" name="payment" />
                <span>🏦 Bank Transfer</span>
              </label>
              <label className="payment-option">
                <input type="radio" name="payment" />
                <span>🅿️ PayPal</span>
              </label>
            </div>
            <p className="payment-info">
              Payment will be processed securely during order submission.
            </p>
          </section>
        </div>

        {/* Order Summary */}
        <div className="order-summary-checkout">
          <h2>Order Summary</h2>

          <div className="order-items">
            {items.map(item => (
              <div key={item.product._id} className="order-item">
                <img
                  src={item.product.images?.[0]?.url}
                  alt={item.product.name}
                />
                <div>
                  <h4>{item.product.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <span>
                  ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="order-totals">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>${itemsPrice.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Tax (10%):</span>
              <span>${taxPrice.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>Shipping:</span>
              <span>{shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}</span>
            </div>
            <div className="total-row final">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={loading || !Object.values(shippingInfo).every(v => v)}
            style={{ width: '100%', marginTop: '20px' }}
          >
            {loading ? 'Processing...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
