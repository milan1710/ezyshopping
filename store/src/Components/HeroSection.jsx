import React from "react";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Background Elements */}
        <div className="hero-bg-elements">
          <div className="floating-circle circle-1"></div>
          <div className="floating-circle circle-2"></div>
          <div className="floating-circle circle-3"></div>
        </div>
        
        <div className="hero-content">
          {/* Left Content */}
          <div className="hero-text">
            {/* Discount Badge */}
            <div className="discount-badge">
              <span className="discount-text">UP TO 40% OFF</span>
              <div className="discount-ribbon"></div>
            </div>

            <h1 className="hero-title">
              <span className="title-line">Professional</span>
              <span className="title-line accent">Kitchenware</span>
              <span className="title-line">Collection</span>
            </h1>
            
            <p className="hero-subtitle">
              Premium non-stick cookware sets, stainless steel utensils & kitchen essentials. 
              <strong> Free shipping</strong> across India with easy COD options.
            </p>

            {/* Features List */}
            <div className="hero-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Free Shipping</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>7-Day Returns</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>COD Available</span>
              </div>
            </div>

            {/* CTA Buttons */}
            {/* <div className="hero-actions">
              <a href="#shop" className="cta-btn primary">
                <span>Shop Now</span>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M13.75 6.75L19.25 12L13.75 17.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19 12H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </a>
              <a href="#collections" className="cta-btn secondary">
                View Collections
              </a>
            </div> */}

            {/* Stats */}
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Products</div>
              </div>
              <div className="stat">
                <div className="stat-number">28+</div>
                <div className="stat-label">Cities</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="hero-visual">
            <div className="image-container">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                alt="Premium Kitchenware Collection"
                className="hero-image"
              />
              
              {/* Floating Cards */}
              <div className="floating-card card-1">
                <div className="card-icon">🔥</div>
                <div className="card-text">Heat Resistant</div>
              </div>
              
              <div className="floating-card card-2">
                <div className="card-icon">🧼</div>
                <div className="card-text">Easy Clean</div>
              </div>
              
              <div className="floating-card card-3">
                <div className="card-icon">⭐</div>
                <div className="card-text">5-Star Rated</div>
              </div>

              {/* Background Decoration */}
              <div className="image-bg-decoration"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}