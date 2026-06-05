import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Menu as MenuIcon, Phone } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand">
        <Coffee className="brand-icon" />
        <span className="brand-name gold-gradient-text">MOCHA</span>
      </div>
      <div className="nav-links">
        <a href="#menu">Menu</a>
        <a href="#about">About</a>
        <a href="#reviews">Reviews</a>
      </div>
      <div className="nav-actions">
        <a href="tel:09872459843" className="action-btn">
          <Phone size={18} />
          <span>Call Now</span>
        </a>
        <button className="mobile-menu-btn">
          <MenuIcon />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
