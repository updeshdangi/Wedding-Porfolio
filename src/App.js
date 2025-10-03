import React, { useState, useEffect } from 'react';
import { TailSpin } from 'react-loader-spinner';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds loading animation
  }, []);

  return (
    <div className="App">
      <div
        className="background-image"
        style={{
          backgroundImage: "url('./imggg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh", // full screen height
          width: "100%",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: -1,
          filter: "blur(2px) brightness(0.95)",
        }}
      />
      <AnimatePresence>
        {loading ? (
          <motion.div
            className="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <TailSpin color="#ff6f61" height={80} width={80} />
          </motion.div>
        ) : (
          <motion.div
            className="glass-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Navbar />
            <Home />
            <Gallery />
            <About />
            <Contact />
            <Footer />
            <div className="floating-hearts">
              {[...Array(12)].map((_, i) => (
                <span key={i} className={`heart heart-${i}`}>❤️</span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;