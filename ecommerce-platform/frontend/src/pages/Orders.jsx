import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { orderAPI } from '../api/api';
import { useAuthStore } from '../context/store';
import { Package, CalendarDays, DollarSign, Truck } from 'lucide-react';

const Orders = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    loadOrders();
  }, [isAuthenticated, navigate]);

  const loadOrders = async () => {
    try {
      const response = await orderAPI.getMyOrders();
      setOrders(response.data.orders);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      processing: '#3b82f6',
      shipped: '#8b5cf6',
      delivered: '#10b981',
      cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="orders-page container">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-state">
          <Package size={64} />
          <h2>No orders yet</h2>
          <p>Start shopping to place your first order!</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.orderNumber}</h3>
                  <p className="order-date">
                    <CalendarDays size={16} />
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="order-price">
                  <DollarSign size={20} />
                  <strong>${order.totalPrice.toFixed(2)}</strong>
                </div>
              </div>

              <div className="order-status">
                <span
                  className="status-badge"
                  style={{
                    backgroundColor: getStatusColor(order.orderStatus),
                    color: 'white'
                  }}
                >
                  <Truck size={16} /> {order.orderStatus.toUpperCase()}
                </span>
              </div>

              <div className="order-items">
                {order.orderItems.map((item, idx) => (
                  <div key={idx} className="order-item-summary">
                    <span>{item.product.name}</span>
                    <span>x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <button
                  className="btn btn-outline"
                  onClick={() => navigate(`/order/${order._id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
