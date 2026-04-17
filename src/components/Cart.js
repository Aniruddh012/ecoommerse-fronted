import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import './Cart.css';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [user, navigate]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cart');
      setCart(response.data.cart);
    } catch (err) {
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }

    try {
      const response = await api.post('/cart/update', {
        productId,
        quantity: newQuantity,
      });
      setCart(response.data.cart);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update cart');
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      const response = await api.post('/cart/remove', { productId });
      setCart(response.data.cart);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to remove item');
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        const response = await api.post('/cart/clear');
        setCart(response.data.cart);
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to clear cart');
      }
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) return <div className="loading">Loading cart...</div>;
  if (error) return <div className="error-message">{error}</div>;

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {isEmpty ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/')} className="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.product._id} className="cart-item">
                <img src={item.product.image} alt={item.product.name} className="item-image" />

                <div className="item-details">
                  <h3 onClick={() => navigate(`/product/${item.product._id}`)}>
                    {item.product.name}
                  </h3>
                  <p className="item-category">{item.product.category}</p>
                  <p className="item-price">Price: ${item.price}</p>
                </div>

                <div className="item-quantity">
                  <button
                    onClick={() => handleUpdateQuantity(item.product._id, item.quantity - 1)}
                    className="qty-btn"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleUpdateQuantity(item.product._id, parseInt(e.target.value))}
                    min="1"
                  />
                  <button
                    onClick={() => handleUpdateQuantity(item.product._id, item.quantity + 1)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>

                <div className="item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  onClick={() => handleRemoveItem(item.product._id)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-item">
              <span>Subtotal:</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>

            <div className="summary-item">
              <span>Shipping:</span>
              <span>Free</span>
            </div>

            <div className="summary-item">
              <span>Tax (10%):</span>
              <span>${(cart.totalPrice * 0.1).toFixed(2)}</span>
            </div>

            <div className="summary-total">
              <span>Total:</span>
              <span>${(cart.totalPrice * 1.1).toFixed(2)}</span>
            </div>

            <button onClick={handleCheckout} className="checkout-btn">
              Proceed to Checkout
            </button>

            <button onClick={handleClearCart} className="clear-cart-btn">
              Clear Cart
            </button>

            <button onClick={() => navigate('/')} className="continue-shopping-btn">
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShoppingCart;
