import React from 'react';
import './Hero.css';

const Hero = ({ onReserveClick }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to Élégance
            </h1>
            <p className="hero-subtitle">
              Where Culinary Art Meets Sophistication
            </p>
            <p className="hero-description">
              Experience the pinnacle of fine dining in an atmosphere of refined elegance. 
              Our master chefs craft extraordinary dishes using the finest ingredients, 
              creating memorable moments that transcend the ordinary.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">
                Explore Menu
              </button>
              <button className="btn btn-secondary" onClick={onReserveClick}>
                Reserve Table
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-visual">
              <div className="elegant-pattern">
                <div className="restaurant-logo">
                  <h2>É</h2>
                  <span>Fine Dining</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 