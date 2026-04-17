import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ShopHub
        </Link>

        <div className="nav-menu">
          <Link to="/" className="nav-link">
            Products
          </Link>

          {user ? (
            <>
              <Link to="/cart" className="nav-link">
                🛒 Cart
              </Link>
              <Link to="/profile" className="nav-link">
                👤 Profile
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-link admin-link">
                  📊 Admin
                </Link>
              )}
              <button className="theme-toggle" onClick={toggleTheme} title="Toggle Dark Mode">
                {isDarkMode ? '☀️' : '🌙'}
              </button>
              <span className="nav-user">Welcome, {user.name}</span>
              <button onClick={handleLogout} className="nav-button logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <button className="theme-toggle" onClick={toggleTheme} title="Toggle Dark Mode">
                {isDarkMode ? '☀️' : '🌙'}
              </button>
              <Link to="/login" className="nav-button login-btn">
                Login
              </Link>
              <Link to="/register" className="nav-button register-btn">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
