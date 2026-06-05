import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './ContentSections.css';

const drinksData = {
  'Specialty Coffee': [
    { name: 'Classic Mocha', desc: 'Rich espresso with steamed milk and premium Belgian chocolate.', price: '₹400', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c10f?w=400&h=300&fit=crop' },
    { name: 'Hazelnut Praline Latte', desc: 'Toasted hazelnut, espresso, velvety milk with a golden finish.', price: '₹550', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop' },
    { name: 'Caramel Macchiato', desc: 'Espresso marked with foamed milk and rich caramel drizzle.', price: '₹450', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop' },
  ],
  'Cold Coffee': [
    { name: 'Mocha Cold Brew', desc: '24-hour steeped beans served over ice with a smooth finish.', price: '₹380', image: 'https://images.unsplash.com/photo-1517701550922-19cc3a83bc88?w=400&h=300&fit=crop' },
    { name: 'Iced Caramel Frappe', desc: 'Blended iced coffee with caramel and whipped cream topping.', price: '₹350', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop' },
    { name: 'Cold Coffee Classic', desc: 'Our signature cold coffee — the best coffee in Patiala, chilled.', price: '₹280', image: 'https://images.unsplash.com/photo-1517487881594-27866f5e4da8?w=400&h=300&fit=crop' },
  ],
  'Mocktails': [
    { name: 'Virgin Mojito', desc: 'Fresh mint, lime, soda, and a hint of sweetness over crushed ice.', price: '₹250', image: 'https://images.unsplash.com/photo-1551024709-8b9447467bca?w=400&h=300&fit=crop' },
    { name: 'Berry Blast', desc: 'Mixed berries, citrus, and sparkling water for a refreshing sip.', price: '₹280', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop' },
    { name: 'Tropical Sunset', desc: 'Pineapple, passion fruit, and grenadine in a vibrant layered mocktail.', price: '₹300', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d42?w=400&h=300&fit=crop' },
  ],
  'Cocktails': [
    { name: 'Smoked Old Fashioned', desc: 'Bourbon, bitters, orange peel with a hickory smoke finish.', price: '₹900', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d42?w=400&h=300&fit=crop' },
    { name: 'Espresso Martini', desc: 'Vodka, fresh espresso, and coffee liqueur — bold and sophisticated.', price: '₹850', image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop' },
    { name: 'Mocha Sangria', desc: 'Red wine, mixed berries, brandy, and a touch of cinnamon.', price: '₹700', image: 'https://images.unsplash.com/photo-1551538827-9c037cb808de?w=400&h=300&fit=crop' },
  ],
  'Premium Shakes': [
    { name: 'Chocolate Overload', desc: 'Triple chocolate blended into a thick, indulgent milkshake.', price: '₹320', image: 'https://images.unsplash.com/photo-1572490122747-3969b75c699f?w=400&h=300&fit=crop' },
    { name: 'Oreo Dream Shake', desc: 'Creamy vanilla shake loaded with crushed Oreo cookies.', price: '₹300', image: 'https://images.unsplash.com/photo-1572490122747-3969b75c699f?w=400&h=300&fit=crop' },
    { name: 'Strawberry Bliss', desc: 'Fresh strawberries blended with ice cream and a berry swirl.', price: '₹290', image: 'https://images.unsplash.com/photo-1572490122747-3969b75c699f?w=400&h=300&fit=crop' },
  ],
};

const categories = Object.keys(drinksData);

const SignatureDrinks = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section id="signature-drinks" className="content-section bg-secondary">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-subtitle">SIGNATURE DRINKS</h2>
          <h3 className="section-title">Crafted To <span className="gold-gradient-text">Impress</span></h3>
          <p className="section-intro">
            From artisan coffees to handcrafted cocktails in Patiala — every sip is a celebration of flavor and craftsmanship.
          </p>
        </motion.div>

        <div className="drinks-category-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`drinks-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          className="drinks-grid"
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {drinksData[activeCategory].map((drink, index) => (
            <motion.div
              key={drink.name}
              className="drink-card glass-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <img
                src={drink.image}
                alt={drink.name}
                className="drink-image"
                loading="lazy"
                decoding="async"
              />
              <div className="drink-body">
                <h4>{drink.name}</h4>
                <p className="item-desc">{drink.desc}</p>
                <div className="drink-price gold-gradient-text">{drink.price}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SignatureDrinks;
