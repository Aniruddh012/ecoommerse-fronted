import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import './UserProfile.css';

const UserProfile = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/orders/my-orders');
      setOrders(response.data.orders);
    } catch (err) {
      console.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#ff9800';
      case 'processing':
        return '#2196f3';
      case 'shipped':
        return '#4caf50';
      case 'delivered':
        return '#4caf50';
      case 'cancelled':
        return '#f44336';
      default:
        return '#999';
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-info">
          <div className="profile-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div className="profile-details">
            <h1>{user?.name}</h1>
            <p>{user?.email}</p>
            <span className="user-role">Member</span>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          📦 My Orders {orders.length > 0 && `(${orders.length})`}
        </button>
        <button
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙️ Settings
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'orders' && (
          <div className="orders-section">
            <h2>Order History</h2>
            {loading ? (
              <div className="loading">Loading orders...</div>
            ) : orders.length > 0 ? (
              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order._id} className="order-card">
                    <div className="order-header">
                      <div className="order-id">
                        <strong>Order ID:</strong> {order._id.substring(0, 8)}...
                      </div>
                      <div className="order-date">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                      <div
                        className="order-status-badge"
                        style={{ backgroundColor: getStatusColor(order.orderStatus) }}
                      >
                        {order.orderStatus.toUpperCase()}
                      </div>
                    </div>

                    <div className="order-items">
                      {order.items.map((item) => (
                        <div key={item.product._id} className="order-item">
                          <span className="item-name">{item.product.name}</span>
                          <span className="item-qty">Qty: {item.quantity}</span>
                          <span className="item-price">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="order-footer">
                      <div className="order-total">
                        Total: <strong>${(order.totalPrice * 1.1).toFixed(2)}</strong>
                      </div>
                      <div className="order-payment">
                        Payment:{' '}
                        <span
                          style={{
                            color:
                              order.paymentStatus === 'completed' ? '#4caf50' : '#ff9800',
                            fontWeight: 'bold',
                          }}
                        >
                          {order.paymentStatus.toUpperCase()}
                        </span>
                      </div>
                      <button className="view-details-btn">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-orders">
                <p>No orders yet</p>
                <a href="/" className="shop-now-btn">Shop Now</a>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-section">
            <h2>Account Settings</h2>
            <div className="settings-group">
              <label>Email Address</label>
              <input type="email" value={user?.email} disabled />
            </div>
            <div className="settings-group">
              <label>Full Name</label>
              <input type="text" value={user?.name} disabled />
            </div>
            <div className="settings-group">
              <label>Account Type</label>
              <input type="text" value={user?.role || 'Customer'} disabled />
            </div>
            <p className="settings-note">Contact support to change your account details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
