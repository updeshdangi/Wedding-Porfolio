import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const form = useRef();
  const [sent, setSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      'service_h5hm9zi',      // EmailJS service ID
      'template_clk1a1s',     // EmailJS template ID
      form.current,
      'vpLzZps9JJ9uKZR7h'          // EmailJS public key
    ).then(
      (result) => {
        setSent(true);
      },
      (error) => {
        alert('Message not sent. Try again!');
      }
    );
  };

  return (
    <motion.section
      id="contact"
      className="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h2>Contact Me</h2>
      <form ref={form} onSubmit={sendEmail}>
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required />
        <button type="submit">Send</button>
        {sent && <p style={{ color: '#ff6f61', marginTop: '12px' }}>Thank you! Your message has been sent.</p>}
      </form>
      <div className="social-links">
        <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer">
          <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" />
        </a>
        <a href="https://facebook.com/yourusername" target="_blank" rel="noopener noreferrer">
          <img src="https://cdn-icons-png.flaticon.com/512/124/124010.png" alt="Facebook" />
        </a>
      </div>
    </motion.section>
  );
};

export default Contact;