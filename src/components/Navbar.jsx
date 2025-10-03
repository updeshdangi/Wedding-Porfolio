import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-scroll';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    return (
      <nav className="navbar">
        <div className="logo">Photography Portfolio</div>
        <div className="nav-links">
          <Link to="home" smooth={true} duration={500}>Home</Link>
          <Link to="gallery" smooth={true} duration={500}>Gallery</Link>
          <Link to="about" smooth={true} duration={500}>About</Link>
          <Link to="contact" smooth={true} duration={500}>Contact</Link>
        </div>
      </nav>
    );
  };

  return (
    <nav className="navbar">
      <div className="logo">Photography Portfolio</div>
      <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <a href="#home">Home</a>
        <a href="#gallery">Gallery</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="hamburger" onClick={toggleMenu}>
        ☰
      </div>
    </nav>
  );
};

export default Navbar;