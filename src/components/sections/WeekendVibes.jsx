import React from 'react';
import { motion } from 'framer-motion';
import { Music, Disc3, Clock, Calendar, Users } from 'lucide-react';
import './ContentSections.css';

const vibes = [
  { icon: <Music size={28} />, title: 'Live Music', desc: 'Acoustic sets and live performances every weekend evening.' },
  { icon: <Disc3 size={28} />, title: 'DJ Nights', desc: 'Curated beats and electrifying DJ sessions after dark.' },
  { icon: <Clock size={28} />, title: 'Happy Hours', desc: 'Exclusive deals on food and drinks during golden hours.' },
  { icon: <Calendar size={28} />, title: 'Special Events', desc: 'Themed nights, seasonal celebrations, and exclusive pop-ups.' },
  { icon: <Users size={28} />, title: 'Group Gatherings', desc: 'Perfect spaces for friends, families, and celebrations.' },
];

const WeekendVibes = () => {
  return (
    <section id="weekend-vibes" className="content-section bg-primary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">WEEKEND VIBES</h2>
          <h3 className="section-title">Weekends Hit <span className="gold-gradient-text">Different</span></h3>
          <p className="section-intro">
            Whether it's a casual brunch, an evening gathering, or a celebration with friends, weekends at Mocha are crafted for unforgettable moments at the finest café and bar in Patiala.
          </p>
        </motion.div>

        <div className="vibes-grid">
          {vibes.map((item, index) => (
            <motion.div
              key={item.title}
              className="vibe-card glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="vibe-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeekendVibes;
