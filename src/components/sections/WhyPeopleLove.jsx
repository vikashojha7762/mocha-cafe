import React from 'react';
import { motion } from 'framer-motion';
import './ContentSections.css';

const stats = [
  { value: '4.3★', label: 'Google Rating' },
  { value: '2200+', label: 'Reviews' },
  { value: '50,000+', label: 'Happy Guests' },
  { value: '100+', label: 'Signature Dishes' },
  { value: '7 Days', label: 'Open Every Week' },
];

const WhyPeopleLove = () => {
  return (
    <section id="why-mocha" className="content-section bg-primary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">WHY PEOPLE LOVE MOCHA</h2>
          <h3 className="section-title">Patiala Keeps <span className="gold-gradient-text">Coming Back</span></h3>
          <p className="section-intro">
            More than just great food, Mocha creates experiences worth sharing. From handcrafted coffees and signature cocktails to vibrant evenings and memorable celebrations, every visit is designed to feel special. Recognized as the best café in Patiala and a premium restaurant experience for fine dining in Patiala.
          </p>
        </motion.div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="stat-value gold-gradient-text">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPeopleLove;
