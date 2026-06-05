import React from 'react';
import { motion } from 'framer-motion';
import { Cake, Heart, Briefcase, GraduationCap, Users, PartyPopper, Wine, Sparkles } from 'lucide-react';
import './ContentSections.css';

const occasions = [
  { icon: <Cake size={32} />, title: 'Birthday Celebrations', desc: 'Make every birthday unforgettable with curated menus and festive ambience.' },
  { icon: <Heart size={32} />, title: 'Anniversary Dinners', desc: 'Romantic settings and fine dining in Patiala for your special milestones.' },
  { icon: <Briefcase size={32} />, title: 'Corporate Gatherings', desc: 'Professional spaces for meetings, team lunches, and business dinners.' },
  { icon: <GraduationCap size={32} />, title: 'College Meetups', desc: 'The go-to spot for students to unwind, celebrate, and create memories.' },
  { icon: <Users size={32} />, title: 'Family Dining', desc: 'Warm, welcoming atmosphere perfect for multi-generational gatherings.' },
  { icon: <PartyPopper size={32} />, title: 'Weekend Parties', desc: 'Elevated weekend celebrations with great food, drinks, and energy.' },
  { icon: <Wine size={32} />, title: 'Friends Night Out', desc: 'Catch up over cocktails, share plates, and enjoy the vibrant vibe.' },
  { icon: <Sparkles size={32} />, title: 'Date Nights', desc: 'Intimate corners, candlelit ambience, and cuisine crafted for two.' },
];

const Occasions = () => {
  return (
    <section id="occasions" className="content-section bg-primary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">PERFECT FOR EVERY OCCASION</h2>
          <h3 className="section-title">Celebrate Every <span className="gold-gradient-text">Moment</span></h3>
          <p className="section-intro">
            From intimate date nights to grand celebrations, Mocha offers a premium restaurant experience tailored to every occasion in Patiala.
          </p>
        </motion.div>

        <div className="occasion-grid">
          {occasions.map((item, index) => (
            <motion.div
              key={item.title}
              className="occasion-card glass-panel"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="occasion-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Occasions;
