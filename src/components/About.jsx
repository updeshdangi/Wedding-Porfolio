import React from 'react';
import { motion } from 'framer-motion';
import ownerPhoto from '../images/owner.jpg'; // Owner ki photo
import './About.css';

const About = () => {
  return (
    <motion.section
      id="about"
      className="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h2>About Me</h2>
      <div className="about-content">
        <img src={ownerPhoto} alt="Brian Anubhav Sahu" className="owner-photo" />
        <div className="owner-info">
          <h3>Brian Anubhav Sahu</h3>
          <p className="tagline">Passionate Photographer</p>
          <p>
            Hi, I'm Brian Anubhav Sahu, a passionate photographer specializing in wedding, haldi, and mehendi shoots.
            I love capturing the emotions and moments that make your special day unforgettable.
          </p>
          <p>
            With over 10 years of experience, I have worked with hundreds of clients to create memories that last a lifetime.
            My style is a blend of traditional and modern photography, ensuring every shot tells a unique story.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn-icons-png.flaticon.com/512/124/124010.png" alt="Facebook" />
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;