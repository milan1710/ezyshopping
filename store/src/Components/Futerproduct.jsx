// src/components/HeroSection.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css"; // ensure this file (updated square image CSS) maujood hai

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="hero" aria-label="Hero section">
      <div className="hero-container">
        <div className="hero-content">
          {/* TEXT */}
          <div className="hero-text">
            <div className="discount-badge" aria-hidden>
              <span className="discount-ribbon" />
              <span className="discount-text">UP TO 40% OFF</span>
            </div>

            <h1 className="hero-title">
              <span className="title-line">Premium Kitchenware</span>
              <span className="title-line accent">For Every Home Chef</span>
            </h1>

            <p className="hero-subtitle">
              Durable non-stick cookware sets, ergonomic handles, and easy-clean surfaces — curated for everyday cooking.
              Fast COD delivery and hassle-free returns.
            </p>

            <div className="hero-features" role="list">
              <div className="feature" role="listitem">
                <div className="feature-icon">✓</div>
                <div>Free COD</div>
              </div>
              <div className="feature" role="listitem">
                <div className="feature-icon">★</div>
                <div>Trusted quality</div>
              </div>
              <div className="feature" role="listitem">
                <div className="feature-icon">⚡</div>
                <div>Fast delivery</div>
              </div>
            </div>

            <div className="hero-actions">
              <button
                className="cta-btn primary"
                onClick={() => {
                  // Scroll to shop / filter section
                  const el = document.getElementById("shop");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Shop Now
                <span className="btn-icon">→</span>
              </button>

              <button
                className="cta-btn secondary"
                onClick={() => navigate("/")}
              >
                Collections
              </button>
            </div>

            <div className="hero-stats" aria-hidden>
              <div className="stat">
                <div className="stat-number">50k+</div>
                <div className="stat-label">Happy customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">200+</div>
                <div className="stat-label">Products</div>
              </div>
              <div className="stat">
                <div className="stat-number">4.7</div>
                <div className="stat-label">Avg. rating</div>
              </div>
            </div>
          </div>

          {/* VISUAL (square image) */}
          <div className="hero-visual" aria-hidden>
            <div className="image-box">
              {/* replace src with your product image path or dynamic prop */}
              <img
                className="hero-image"
                src="/assets/hero-kitchen.png"
                alt="Stylish kitchenware set"
                loading="lazy"
              />
            </div>

            {/* subtle floating cards (optional) */}
            <div className="floating-card card-1">Best Seller</div>
            <div className="floating-card card-2">Top Quality</div>
            <div className="floating-card card-3">COD Available</div>

            <div className="image-bg-decoration" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
