import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="social-links">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          Facebook
        </a>
      </div>
      <p>&copy; 2025 Photography Portfolio. All rights reserved.</p>
    </footer>
  );
};

export default Footer;