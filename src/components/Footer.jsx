import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="gold-gradient-text">MOCHA</h2>
          <p>Café & Bar</p>
        </div>
        
        <div className="footer-links">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#reviews">Reviews</a>
          <a href="https://mocha.co.in/locations/mocha-patiala.html" target="_blank" rel="noreferrer">Official Website</a>
        </div>
        
        <div className="footer-social">
          <a href="https://www.facebook.com/MochaOnline" target="_blank" rel="noreferrer">FB</a>
          <a href="https://www.instagram.com/mochaonline/" target="_blank" rel="noreferrer">IG</a>
          <a href="https://twitter.com/mochaonline" target="_blank" rel="noreferrer">X</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Mocha Café & Bar. Concept Design.</p>
      </div>
    </footer>
  );
};

export default Footer;
