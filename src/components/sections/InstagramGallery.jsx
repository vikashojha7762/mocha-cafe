import React from 'react';
import { motion } from 'framer-motion';
import './ContentSections.css';

const galleryItems = [
  { label: 'Food Photography', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop' },
  { label: 'Drinks', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d42?w=400&h=400&fit=crop' },
  { label: 'Desserts', image: 'https://images.unsplash.com/photo-1551024509-8b9447467bca?w=400&h=400&fit=crop' },
  { label: 'Ambience', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=400&fit=crop' },
  { label: 'Events', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=400&fit=crop' },
  { label: 'Customer Moments', image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768815?w=400&h=400&fit=crop' },
];

const InstagramGallery = () => {
  return (
    <section id="instagram" className="content-section bg-secondary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">INSTAGRAM MOMENTS</h2>
          <h3 className="section-title">Captured At <span className="gold-gradient-text">Mocha</span></h3>
          <p className="section-intro">
            Every corner of Mocha is Instagram-worthy. Share your moments and become part of our visual story.
          </p>
        </motion.div>

        <div className="instagram-grid">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.label}
              className="instagram-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                decoding="async"
              />
              <div className="instagram-overlay">
                <span>{item.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="instagram-cta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>
            Tag <a href="https://www.instagram.com/mochaonline/" target="_blank" rel="noreferrer">@mochaonline</a> To Get Featured
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramGallery;
