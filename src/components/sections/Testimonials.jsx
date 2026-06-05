import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './ContentSections.css';

const testimonials = [
  {
    quote: 'One of the best café experiences in Patiala. The coffee is exceptional and the ambience is simply unmatched.',
    author: 'Google Review',
  },
  {
    quote: 'Great ambience, food, and overall vibe. Perfect for a relaxed evening with friends or a special date night.',
    author: 'Zomato Review',
  },
  {
    quote: 'Perfect place for celebrations and gatherings. We hosted our anniversary here and it was absolutely magical.',
    author: 'Google Review',
  },
  {
    quote: 'Excellent food and premium atmosphere. If you want great dining in Patiala, this is the place to visit.',
    author: 'Justdial Review',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="content-section bg-primary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">CUSTOMER TESTIMONIALS</h2>
          <h3 className="section-title">What Our <span className="gold-gradient-text">Guests Say</span></h3>
          <p className="section-intro">
            Real experiences from guests who have made Mocha their favorite destination for fine dining, coffee, and cocktails in Patiala.
          </p>
        </motion.div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              className="testimonial-card glass-panel"
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                ))}
              </div>
              <blockquote>"{item.quote}"</blockquote>
              <div className="testimonial-author">— {item.author}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
