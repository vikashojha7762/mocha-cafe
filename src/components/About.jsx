import React from 'react';
import { MapPin, Clock, Phone, Star } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-grid">
        <div className="about-content">
          <h2 className="section-subtitle">VISIT US</h2>
          <h3 className="section-title">The Mocha <span className="gold-gradient-text">Experience</span></h3>
          <p className="about-desc">
            Nestled in the vibrant heart of Patiala, Mocha Café & Bar offers a sanctuary for food lovers and coffee aficionados alike. Whether you're here for our signature brews, a gourmet meal, or to unwind during happy hours, we promise an unforgettable experience.
          </p>
          
          <div className="info-cards">
            <div className="info-card glass-panel">
              <MapPin className="info-icon" />
              <h4>Location</h4>
              <p>O, 4-5, S.C, Bhupindra Rd, Bachittar Nagar, Punjabi Bagh, Patiala, Punjab 147004</p>
            </div>
            
            <div className="info-card glass-panel">
              <Clock className="info-icon" />
              <h4>Hours</h4>
              <p>Opens Daily at 11:00 AM</p>
              <p className="highlight-text">Popular at 7 PM (Expect up to 30 mins wait)</p>
            </div>
            
            <div className="info-card glass-panel">
              <Phone className="info-icon" />
              <h4>Contact</h4>
              <p>+91 98724 59843</p>
              <p>People typically spend 45 min to 4 hr here.</p>
            </div>
          </div>
        </div>

        <div className="reviews-content" id="reviews">
          <div className="rating-badge glass-panel">
            <div className="rating-score">4.3</div>
            <div className="rating-stars">
              <Star fill="var(--accent-gold)" color="var(--accent-gold)" />
              <Star fill="var(--accent-gold)" color="var(--accent-gold)" />
              <Star fill="var(--accent-gold)" color="var(--accent-gold)" />
              <Star fill="var(--accent-gold)" color="var(--accent-gold)" />
              <Star color="var(--accent-gold)" />
            </div>
            <p className="review-count">2,202 Google Reviews</p>
          </div>

          <div className="review-platforms">
            <div className="platform">
              <h5>Zomato</h5>
              <p className="gold-gradient-text">4.5 / 5</p>
              <span>326 votes</span>
            </div>
            <div className="platform">
              <h5>Justdial</h5>
              <p className="gold-gradient-text">4.3 / 5</p>
              <span>1,826 votes</span>
            </div>
            <div className="platform">
              <h5>Magicpin</h5>
              <p className="gold-gradient-text">4.9 / 5</p>
              <span>3 votes</span>
            </div>
          </div>

          <div className="user-reviews">
            <div className="review-item glass-panel">
              <p>"Food tastes good, the portions are a bit small, ambience seems okay."</p>
            </div>
            <div className="review-item glass-panel">
              <p>"If you are a high end customer who wants great dining just visit this place."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
