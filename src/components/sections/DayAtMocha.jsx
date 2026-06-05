import React from 'react';
import { motion } from 'framer-motion';
import './ContentSections.css';

const timeline = [
  {
    period: 'Morning',
    title: 'Sunrise Serenity',
    desc: 'Fresh coffee aromas, breakfast platters, peaceful conversations. Start your day at the best café in Patiala with artisan brews and warm morning light.',
  },
  {
    period: 'Afternoon',
    title: 'Midday Momentum',
    desc: 'Business lunches, work sessions, specialty beverages. The perfect setting for productive afternoons and refined dining in Patiala.',
  },
  {
    period: 'Evening',
    title: 'Golden Hour',
    desc: 'Golden-hour ambience, desserts, family dining. As the sun sets, Mocha transforms into a warm haven for memorable meals together.',
  },
  {
    period: 'Night',
    title: 'After Dark',
    desc: 'Cocktails, music, celebrations, vibrant social energy. Experience the best bar in Patiala as the night comes alive with energy and elegance.',
  },
];

const DayAtMocha = () => {
  return (
    <section id="day-at-mocha" className="content-section bg-secondary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">A DAY AT MOCHA</h2>
          <h3 className="section-title">From Dawn To <span className="gold-gradient-text">Midnight</span></h3>
          <p className="section-intro">
            Every hour at Mocha tells a different story. Experience the rhythm of a premium café and bar in Patiala throughout the day.
          </p>
        </motion.div>

        <div className="timeline">
          {timeline.map((item, index) => (
            <motion.div
              key={item.period}
              className="timeline-item glass-panel"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="timeline-period">{item.period}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DayAtMocha;
