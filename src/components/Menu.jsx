import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Utensils, Coffee, Wine } from 'lucide-react';
import './Menu.css';

const menuData = [
  {
    category: 'Signature Coffee',
    icon: <Coffee />,
    items: [
      { name: 'Classic Mocha', desc: 'Rich espresso with steamed milk and premium chocolate', price: '₹400' },
      { name: 'Hazelnut Praline Latte', desc: 'Toasted hazelnut, espresso, velvety milk, gold dust', price: '₹550' },
      { name: 'Cold Brew Reserve', desc: '24-hour steeped single-origin beans, served on ice', price: '₹450' },
    ]
  },
  {
    category: 'Gourmet Bites',
    icon: <Utensils />,
    items: [
      { name: 'Truffle Mushroom Risotto', desc: 'Arborio rice, wild mushrooms, truffle oil, parmesan', price: '₹850' },
      { name: 'Avocado Tartine', desc: 'Sourdough, smashed avocado, cherry tomatoes, microgreens (Vegan)', price: '₹600' },
      { name: 'Pan-Seared Salmon', desc: 'Norwegian salmon, asparagus, lemon butter sauce', price: '₹1,200' },
    ]
  },
  {
    category: 'Bar & Spirits',
    icon: <Wine />,
    items: [
      { name: 'Smoked Old Fashioned', desc: 'Bourbon, bitters, orange peel, hickory smoke', price: '₹900' },
      { name: 'Espresso Martini', desc: 'Vodka, fresh espresso, coffee liqueur', price: '₹850' },
      { name: 'Mocha Sangria', desc: 'Red wine, mixed berries, brandy, cinnamon', price: '₹1,400' },
    ]
  }
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="menu" className="menu-section">
      <div className="section-header">
        <h2 className="section-subtitle">OUR OFFERINGS</h2>
        <h3 className="section-title">A Symphony of <span className="gold-gradient-text">Flavors</span></h3>
        <p className="menu-price-range">Price per person: ₹400 – ₹1,400</p>
        <div className="menu-tags">
          <span className="tag">All you can eat</span>
          <span className="tag">Happy-hour food</span>
          <span className="tag">Vegan options</span>
        </div>
      </div>

      <div className="menu-container">
        <div className="menu-categories">
          {menuData.map((category, index) => (
            <button 
              key={index} 
              className={`category-btn ${activeCategory === index ? 'active' : ''}`}
              onClick={() => setActiveCategory(index)}
            >
              <span className="category-icon">{category.icon}</span>
              {category.category}
            </button>
          ))}
        </div>

        <motion.div 
          className="menu-items glass-panel"
          key={activeCategory}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {menuData[activeCategory].items.map((item, index) => (
            <div className="menu-item" key={index}>
              <div className="item-details">
                <h4 className="item-name">{item.name}</h4>
                <p className="item-desc">{item.desc}</p>
              </div>
              <div className="item-price gold-gradient-text">{item.price}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
