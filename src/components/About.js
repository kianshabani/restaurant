import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">
              About Élégance
            </h2>
            <p className="about-description">
              Welcome to Élégance, where culinary excellence meets refined sophistication. 
              Since our establishment in 2010, we have been crafting extraordinary dining 
              experiences that transcend the ordinary. Our commitment to excellence is 
              reflected in every dish, every service, and every moment we share with our guests.
            </p>

            <div className="about-features">
              <div className="feature">
                <i className="fas fa-utensils"></i>
                <h3>Master Chefs</h3>
                <p>Our award-winning chefs create culinary masterpieces with passion and precision</p>
              </div>
              <div className="feature">
                <i className="fas fa-leaf"></i>
                <h3>Fresh Ingredients</h3>
                <p>We source only the finest, locally-sourced ingredients for exceptional quality</p>
              </div>
              <div className="feature">
                <i className="fas fa-star"></i>
                <h3>Elegant Atmosphere</h3>
                <p>Experience dining in our sophisticated, intimate setting designed for memorable moments</p>
              </div>
            </div>

            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Happy Guests</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Signature Dishes</span>
              </div>
              <div className="stat">
                <span className="stat-number">14</span>
                <span className="stat-label">Years of Excellence</span>
              </div>
            </div>
          </div>

          <div className="about-image">
            <div className="about-visual">
              <div className="elegant-frame"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 