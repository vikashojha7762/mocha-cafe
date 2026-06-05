import React from 'react';
import { motion } from 'framer-motion';
import './ContentSections.css';

const experiences = [
  {
    icon: '☕',
    title: 'Handcrafted Coffee',
    desc: 'Single-origin beans, artisanal brewing, and the best coffee in Patiala — crafted with precision and passion in every cup.',
  },
  {
    icon: '🍸',
    title: 'Signature Cocktails',
    desc: 'Expertly mixed cocktails in Patiala featuring premium spirits, fresh ingredients, and Mocha\'s signature flair.',
  },
  {
    icon: '🍰',
    title: 'Fresh Desserts',
    desc: 'Indulgent desserts in Patiala baked fresh daily — from molten lava cakes to artisan cheesecakes that delight every palate.',
  },
  {
    icon: '🍽️',
    title: 'Global Cuisine',
    desc: 'A curated menu blending international flavors with local favorites, making us the best restaurant in Patiala for diverse dining.',
  },
  {
    icon: '🎵',
    title: 'Live Music & Events',
    desc: 'Vibrant evenings with live performances, DJ nights, and special events that transform every visit into a celebration.',
  },
  {
    icon: '🌿',
    title: 'Premium Ambience',
    desc: 'Sophisticated interiors, warm lighting, and an atmosphere that defines the ultimate café and bar in Patiala experience.',
  },
];

const MochaExperience = () => {
  return (
    <section id="experience" className="content-section bg-secondary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">THE MOCHA EXPERIENCE</h2>
          <h3 className="section-title">More Than A Café. <span className="gold-gradient-text">A Destination.</span></h3>
        </motion.div>

        <div className="experience-grid">
          {experiences.map((item, index) => (
            <motion.div
              key={item.title}
              className="experience-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <span className="experience-icon">{item.icon}</span>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MochaExperience;
