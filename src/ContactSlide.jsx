// src/ContactSlide.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function ContactSlide({ current, slidesLength }) {
  const isActive = current === slidesLength;
  return (
    <motion.section
      className={`slide ${isActive ? 'active' : ''}`}
      data-fixed
      initial={{ y: 100, opacity: 0 }}
      animate={isActive ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 0.9, 0.31, 1] }}
    >
      <div className="panel" style={{ flexDirection: 'column', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--magenta)', marginBottom: '1rem' }}>Contact Us</h1>
        <p style={{ color: '#222', fontSize: '1.05rem', maxWidth: '560px' }}>
          Reach out for bookings, collaborations or event inquiries.
        </p>

        <div className="contact-info">
          <strong>Email:</strong><br />
          magentaevents@gmail.com
        </div>

        <div className="contact-info" style={{ marginTop: '20px' }}>
          <strong>Phone:</strong><br />
          +91 98765 43210
        </div>
      </div>
    </motion.section>
  );
}
