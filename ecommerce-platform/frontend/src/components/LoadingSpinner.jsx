import React from 'react';
import '../styles/header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-wrapper">
          <h1 className="logo">ShopHub</h1>
          <nav className="nav">
            <a href="/">Home</a>
            <a href="/products">Products</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
