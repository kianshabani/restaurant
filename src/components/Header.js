import React from 'react';
import './Header.css';

const Header = ({ cartItemCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Élégance</h1>
          <span className="logo-subtitle">Fine Dining</span>
        </div>

        <nav className="nav">
          <a href="#home" className="nav-link">Home</a>
          <a href="#menu" className="nav-link">Menu</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <div className="cart-icon" onClick={onCartClick}>
          <i className="fas fa-shopping-cart"></i>
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header; 