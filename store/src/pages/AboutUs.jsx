import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./AboutUs.css";

// Team members data
const teamMembers = [
  {
    id: 1,
    name: "Milan Kansara",
    role: "Founder & CEO",
    description: "With over 8 years of experience in the kitchenware industry, Milan founded Ezy Shopping with a vision to bring high-quality kitchen products to every Indian household.",
    image: "/api/placeholder/200/200",
    expertise: ["Product Sourcing", "Quality Control", "Business Strategy"]
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Head of Operations",
    description: "Priya ensures that our operations run smoothly and our customers receive their orders on time with the best packaging.",
    image: "/api/placeholder/200/200",
    expertise: ["Supply Chain", "Customer Service", "Logistics"]
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "Quality Manager",
    description: "Rahul is responsible for maintaining our high quality standards and testing every product before it reaches our customers.",
    image: "/api/placeholder/200/200",
    expertise: ["Quality Assurance", "Product Testing", "Standards"]
  }
];

// Values data
const ourValues = [
  {
    icon: "✅",
    title: "Quality First",
    description: "Every product undergoes rigorous quality checks to ensure durability and performance."
  },
  {
    icon: "💰",
    title: "Best Prices",
    description: "We work directly with manufacturers to bring you the best prices without compromising quality."
  },
  {
    icon: "🚚",
    title: "Fast Delivery",
    description: "Quick and reliable delivery across India with safe and secure packaging."
  },
  {
    icon: "💝",
    title: "Customer Love",
    description: "Your satisfaction is our priority. We're here to help you create wonderful cooking experiences."
  }
];

// Stats data
const stats = [
  { number: "10,000+", label: "Happy Customers" },
  { number: "500+", label: "Quality Products" },
  { number: "50+", label: "Cities Served" },
  { number: "98%", label: "Positive Reviews" }
];

export default function AboutUs() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page-main">
      <Helmet>
        <title>About Us - Ezy Shopping | Premium Kitchenware</title>
        <meta name="description" content="Learn about Ezy Shopping - founded by Milan Kansara. We provide high-quality kitchenware products at best prices with excellent customer service." />
        <link rel="canonical" href="/about" />
      </Helmet>

      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="about-container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About Ezy Shopping</h1>
            <p className="about-hero-subtitle">
              Your Trusted Partner for Premium Kitchenware Since 2018
            </p>
            <div className="about-hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="about-stat-item">
                  <div className="about-stat-number">{stat.number}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story-section">
        <div className="about-container">
          <div className="about-story-grid">
            <div className="about-story-content">
              <h2>Our Story</h2>
              <p className="about-story-text">
                Founded in 2018 by <strong>Milan Kansara</strong>, Ezy Shopping began with a simple mission: 
                to make high-quality kitchenware accessible to every Indian home at affordable prices.
              </p>
              <p className="about-story-text">
                What started as a small venture has grown into a trusted name in kitchenware, serving 
                thousands of satisfied customers across India. We believe that cooking should be a joy, 
                and the right tools can make all the difference.
              </p>
              <p className="about-story-text">
                Today, we continue to uphold our founding principles of quality, affordability, and 
                exceptional customer service in every product we offer.
              </p>
              <div className="about-story-features">
                <div className="about-feature">
                  <span className="about-feature-icon">🏭</span>
                  <span>Direct from Manufacturers</span>
                </div>
                <div className="about-feature">
                  <span className="about-feature-icon">🔍</span>
                  <span>Rigorous Quality Checks</span>
                </div>
                <div className="about-feature">
                  <span className="about-feature-icon">🛡️</span>
                  <span>1-Year Warranty on Products</span>
                </div>
              </div>
            </div>
            <div className="about-story-image">
              <div className="about-image-placeholder">
                <span>🏪 Our Store</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission-section">
        <div className="about-container">
          <div className="about-mission-grid">
            <div className="about-mission-card">
              <h3>Our Mission</h3>
              <p>
                To empower every home cook with high-quality, durable kitchenware that makes cooking 
                enjoyable and efficient. We strive to be your go-to destination for all kitchen needs.
              </p>
            </div>
            <div className="about-mission-card">
              <h3>Our Vision</h3>
              <p>
                To become India's most trusted kitchenware brand, known for exceptional quality, 
                innovative products, and outstanding customer service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values-section">
        <div className="about-container">
          <h2 className="about-section-title">Why Choose Ezy Shopping?</h2>
          <div className="about-values-grid">
            {ourValues.map((value, index) => (
              <div key={index} className="about-value-card">
                <div className="about-value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team-section">
        <div className="about-container">
          <h2 className="about-section-title">Meet Our Team</h2>
          <div className="about-team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="about-team-card">
                <div className="about-member-image">
                  <div className="about-image-placeholder">
                    <span>👤</span>
                  </div>
                </div>
                <div className="about-member-info">
                  <h3>{member.name}</h3>
                  <p className="about-member-role">{member.role}</p>
                  <p className="about-member-description">{member.description}</p>
                  <div className="about-member-expertise">
                    {member.expertise.map((skill, index) => (
                      <span key={index} className="about-expertise-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="about-products-section">
        <div className="about-container">
          <div className="about-products-content">
            <h2>Our Kitchenware Collection</h2>
            <p>
              We specialize in a wide range of kitchenware products including cookware, bakeware, 
              kitchen tools, storage solutions, and much more. Each product is carefully selected 
              to ensure it meets our high standards of quality and performance.
            </p>
            <div className="about-product-categories">
              <div className="about-category">🍳 Cookware Sets</div>
              <div className="about-category">🔪 Kitchen Tools</div>
              <div className="about-category">🥘 Bakeware</div>
              <div className="about-category">🍽️ Servingware</div>
              <div className="about-category">🧂 Storage Containers</div>
              <div className="about-category">☕ Small Appliances</div>
            </div>
            <Link to="/" className="about-cta-button">
              Explore Our Products
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="about-container">
          <div className="about-cta-content">
            <h2>Ready to Upgrade Your Kitchen?</h2>
            <p>Join thousands of satisfied customers who trust Ezy Shopping for their kitchenware needs.</p>
            <div className="about-cta-buttons">
              <Link to="/" className="about-cta-button about-primary">
                Shop Now
              </Link>
              <Link to="/contact" className="about-cta-button about-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}