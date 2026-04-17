import React, { useState, useEffect, useContext} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrder();
  }, [user, orderId, navigate]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/orders/${orderId}`);
      setOrder(response.data.order);
    } catch (err) {
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading order details...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!order) return <div className="error-message">Order not found</div>;

  return (
    <div className="order-confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="order-id">Order ID: {order._id}</p>

        <div className="order-details">
          <div className="details-section">
            <h3>Shipping Address</h3>
            <p>{order.shippingAddress.name}</p>
            <p>{order.shippingAddress.address}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
            </p>
            <p>{order.shippingAddress.country}</p>
          </div>

          <div className="details-section">
            <h3>Order Status</h3>
            <div className={`status-badge ${order.orderStatus}`}>
              {order.orderStatus.toUpperCase()}
            </div>
            <p className="payment-status">
              Payment: <span className={`payment-${order.paymentStatus}`}>
                {order.paymentStatus.toUpperCase()}
              </span>
            </p>
          </div>
        </div>

        <div className="items-recap">
          <h3>Order Items</h3>
          <div className="recap-table">
            {order.items.map((item) => (
              <div key={item.product._id} className="recap-row">
                <span className="item-name">{item.product.name}</span>
                <span className="item-qty">Qty: {item.quantity}</span>
                <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="total-section">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>${order.totalPrice.toFixed(2)}</span>
          </div>
          <div className="total-row">
            <span>Tax (10%):</span>
            <span>${(order.totalPrice * 0.1).toFixed(2)}</span>
          </div>
          <div className="total-row grand-total">
            <span>Grand Total:</span>
            <span>${(order.totalPrice * 1.1).toFixed(2)}</span>
          </div>
        </div>

        <p className="confirmation-message">
          Thank you for your order! We'll send you an email confirmation shortly with tracking information.
        </p>

        <div className="action-buttons">
          <button onClick={() => navigate('/orders')} className="view-orders-btn">
            View My Orders
          </button>
          <button onClick={() => navigate('/')} className="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
