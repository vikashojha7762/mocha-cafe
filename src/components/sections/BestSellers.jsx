import React from 'react';
import { motion } from 'framer-motion';
import './ContentSections.css';

const bestsellers = [
  {
    name: 'Dynamite Chicken',
    desc: 'Crispy chicken tossed in our fiery signature sauce with a perfect kick.',
    price: '₹450',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop',
  },
  {
    name: 'Loaded Nachos',
    desc: 'Golden tortilla chips layered with cheese, salsa, jalapeños, and sour cream.',
    price: '₹380',
    image: 'https://images.unsplash.com/photo-1513456852971-3c5a7ff75685?w=400&h=300&fit=crop',
  },
  {
    name: 'Alfredo Pasta',
    desc: 'Creamy parmesan Alfredo sauce tossed with perfectly al dente fettuccine.',
    price: '₹420',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop',
  },
  {
    name: 'Mocha Signature Burger',
    desc: 'Juicy patty, artisan bun, secret sauce — our most celebrated burger.',
    price: '₹350',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  },
  {
    name: 'Chocolate Overload Shake',
    desc: 'Rich Belgian chocolate blended into a velvety, indulgent milkshake.',
    price: '₹320',
    image: 'https://images.unsplash.com/photo-1572490122747-3969b75c699f?w=400&h=300&fit=crop',
  },
  {
    name: 'Sizzling Brownie',
    desc: 'Warm chocolate brownie served sizzling with vanilla ice cream on top.',
    price: '₹380',
    image: 'https://images.unsplash.com/photo-1607920591418-859390b1a77d?w=400&h=300&fit=crop',
  },
  {
    name: 'Molten Lava Cake',
    desc: 'Decadent chocolate cake with a flowing molten center, served warm.',
    price: '₹350',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
  },
  {
    name: 'Cold Coffee',
    desc: 'Our signature cold brew blended with milk and a touch of sweetness.',
    price: '₹280',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop',
  },
];

const BestSellers = () => {
  return (
    <section id="bestsellers" className="content-section bg-primary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">BEST SELLERS</h2>
          <h3 className="section-title">Guest <span className="gold-gradient-text">Favorites</span></h3>
          <p className="section-intro">
            Discover the dishes our guests can't stop ordering — each one a testament to why Mocha is among the best restaurants in Patiala.
          </p>
        </motion.div>

        <div className="bestseller-grid">
          {bestsellers.map((item, index) => (
            <motion.div
              key={item.name}
              className="bestseller-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <span className="bestseller-badge">Popular</span>
              <img
                src={item.image}
                alt={item.name}
                className="bestseller-image"
                loading="lazy"
                decoding="async"
              />
              <div className="bestseller-body">
                <h4>{item.name}</h4>
                <p className="item-desc">{item.desc}</p>
                <div className="bestseller-price gold-gradient-text">{item.price}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
