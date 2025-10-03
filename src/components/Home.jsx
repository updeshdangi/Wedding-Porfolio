import React from 'react';
import { motion } from 'framer-motion';
import { Parallax } from 'react-parallax';
import './Home.css';
import Countdown from './Countdown';

const Home = () => {
  return (
    <Parallax bgImage="/images/black.jpg" strength={500}>
      <motion.section
        id="home"
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="hero-title"
        >
          Photography Portfolio
        </motion.h1>
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="hero-subtitle"
        >
          Capturing Moments, Creating Memories
        </motion.p>
        <motion.button
          className="cta-button"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          whileHover={{ scale: 1.1, backgroundColor: '#ff3b2f' }}
          whileTap={{ scale: 0.9 }}
        >
          View Portfolio
        </motion.button>
        <Countdown />
      </motion.section>
    </Parallax>
  );
};

export default Home;