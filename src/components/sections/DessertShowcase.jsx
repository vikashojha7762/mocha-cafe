import React from 'react';
import { motion } from 'framer-motion';
import './ContentSections.css';

const desserts = [
  {
    name: 'Molten Lava Cake',
    desc: 'Warm chocolate cake with a flowing molten center, served with vanilla ice cream.',
    price: '₹350',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=400&fit=crop',
  },
  {
    name: 'Blueberry Cheesecake',
    desc: 'Creamy New York-style cheesecake topped with fresh blueberry compote.',
    price: '₹320',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop',
  },
  {
    name: 'Sizzling Brownie',
    desc: 'Hot chocolate brownie on a sizzling plate with ice cream and chocolate sauce.',
    price: '₹380',
    image: 'https://images.unsplash.com/photo-1607920591418-859390b1a77d?w=400&h=400&fit=crop',
  },
  {
    name: 'Chocolate Fantasy Shake',
    desc: 'Triple chocolate indulgence blended into a thick, dreamy milkshake.',
    price: '₹300',
    image: 'https://images.unsplash.com/photo-1572490122747-3969b75c699f?w=400&h=400&fit=crop',
  },
  {
    name: 'Tiramisu',
    desc: 'Classic Italian layers of espresso-soaked ladyfingers and mascarpone cream.',
    price: '₹340',
    image: 'https://images.unsplash.com/photo-1571877227209-a0d98ea607e9?w=400&h=400&fit=crop',
  },
];

const DessertShowcase = () => {
  return (
    <section id="desserts" className="content-section bg-secondary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">DESSERT SHOWCASE</h2>
          <h3 className="section-title">Enter The <span className="gold-gradient-text">Dessert Universe</span></h3>
          <p className="section-intro">
            Indulge in the finest desserts in Patiala — where every sweet creation is a masterpiece of flavor and presentation.
          </p>
        </motion.div>

        <div className="dessert-grid">
          {desserts.map((item, index) => (
            <motion.div
              key={item.name}
              className="dessert-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="dessert-image-wrap">
                <img
                  src={item.image}
                  alt={item.name}
                  className="dessert-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="dessert-body">
                <h4>{item.name}</h4>
                <p className="item-desc">{item.desc}</p>
                <div className="dessert-price gold-gradient-text">{item.price}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DessertShowcase;
