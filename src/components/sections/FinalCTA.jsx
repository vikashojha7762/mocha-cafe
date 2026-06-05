import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin } from 'lucide-react';
import './ContentSections.css';

const FinalCTA = () => {
  return (
    <section id="reserve" className="final-cta-section bg-secondary">
      <motion.div
        className="final-cta-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-subtitle">RESERVE YOUR EXPERIENCE</h2>
        <h3 className="section-title">Your Table Is <span className="gold-gradient-text">Waiting</span></h3>
        <p className="section-intro">
          Whether you're planning a coffee date, a family dinner, a business meeting, or a celebration with friends, Mocha offers a premium restaurant experience designed to create lasting memories at the best café and bar in Patiala.
        </p>

        <div className="cta-buttons">
          <a href="tel:09872459843" className="btn-primary">
            <Phone size={18} />
            Reserve A Table
          </a>
          <a
            href="https://mocha.co.in/locations/mocha-patiala.html"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            Order Online
          </a>
          <a href="tel:09872459843" className="btn-secondary">
            <Phone size={18} />
            Call Now
          </a>
          <a
            href="https://maps.google.com/?q=Mocha+Cafe+Bar+Patiala+Bhupindra+Road"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <MapPin size={18} />
            Get Directions
          </a>
        </div>
      </motion.div>

      <p className="seo-keywords" aria-hidden="true">
        Best Café In Patiala, Best Coffee In Patiala, Best Restaurant In Patiala, Best Bar In Patiala,
        Fine Dining In Patiala, Cafe And Bar In Patiala, Desserts In Patiala, Cocktails In Patiala,
        Premium Restaurant Experience
      </p>
    </section>
  );
};

export default FinalCTA;
