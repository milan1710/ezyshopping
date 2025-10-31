import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./Contact.css";

export default function Contact() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const contactInfo = [
    {
      icon: "📞",
      title: "Call Us",
      details: "92655 95346",
      description: "Available 9:00 AM - 7:00 PM, Monday to Saturday"
    },
    {
      icon: "📍",
      title: "Visit Our Store",
      details: "Ezy Shopping Office, Bus Stand Chowk, Near Tulsi Dining Hall, Upleta, Gujarat 360490",
      description: "Come visit us and explore our premium kitchenware collection"
    },
    {
      icon: "🕒",
      title: "Store Hours",
      details: "Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 6:00 PM",
      description: "We're here to serve you with the best kitchenware products"
    },
    {
      icon: "📧",
      title: "Email Us",
      details: "support@ezyshopping.site",
      description: "Send us your queries and we'll get back to you within 24 hours"
    }
  ];

  const faqs = [
    {
      question: "Do you offer home delivery?",
      answer: "Yes, we offer free home delivery within Upleta city limits. For other areas, delivery charges may apply."
    },
    {
      question: "What is your return policy?",
      answer: "We offer 7-day return policy for unused products in original packaging. Please bring your bill for returns."
    },
    {
      question: "Do you provide product demonstrations?",
      answer: "Absolutely! Visit our store and our experts will demonstrate any product you're interested in."
    },
    {
      question: "Are your products covered under warranty?",
      answer: "Yes, most of our products come with manufacturer warranty. Warranty period varies by product."
    }
  ];

  return (
    <div className="contact-page-main">
      <Helmet>
        <title>Contact Us - Ezy Shopping | Upleta, Gujarat</title>
        <meta name="description" content="Get in touch with Ezy Shopping. Visit our store in Upleta, Gujarat or call us at 92655 95346. Your trusted kitchenware partner." />
        <link rel="canonical" href="/contact" />
      </Helmet>

      {/* Hero Section */}
      <section className="contact-hero-section">
        <div className="contact-container">
          <div className="contact-hero-content">
            <h1 className="contact-hero-title">Get in Touch</h1>
            <p className="contact-hero-subtitle">
              We're here to help you find the perfect kitchenware for your home
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="contact-container">
          <h2 className="contact-section-title">Contact Information</h2>
          <div className="contact-info-grid">
            {contactInfo.map((item, index) => (
              <div key={index} className="contact-info-card">
                <div className="contact-info-icon">{item.icon}</div>
                <h3 className="contact-info-title">{item.title}</h3>
                <p className="contact-info-details">{item.details}</p>
                <p className="contact-info-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Location Section */}
      <section className="contact-location-section">
        <div className="contact-container">
          <div className="location-grid">
            <div className="location-content">
              <h2>Visit Our Store</h2>
              <p className="location-address">
                <strong>Ezy Shopping Office</strong><br />
                Bus Stand Chowk, Near Tulsi Dining Hall<br />
                Upleta, Gujarat 360490
              </p>
              <div className="location-features">
                <div className="location-feature">
                  <span className="feature-icon">🅿️</span>
                  <span>Ample Parking Space</span>
                </div>
                <div className="location-feature">
                  <span className="feature-icon">♿</span>
                  <span>Wheelchair Accessible</span>
                </div>
                <div className="location-feature">
                  <span className="feature-icon">🔍</span>
                  <span>Product Demonstrations Available</span>
                </div>
                <div className="location-feature">
                  <span className="feature-icon">💳</span>
                  <span>All Payment Methods Accepted</span>
                </div>
              </div>
            </div>
            <div className="location-map">
              <div className="map-placeholder">
                <div className="map-content">
                  <span className="map-icon">🗺️</span>
                  <h3>Our Location</h3>
                  <p>Bus Stand Chowk, Upleta</p>
                  <p>Near Tulsi Dining Hall</p>
                  <div className="map-actions">
                    <a 
                      href="https://maps.google.com/?q=Ezy+Shopping+Office+Bus+Stand+Chowk+Near+Tulsi+Dining+Hall+Upleta+Gujarat+360490" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="map-button"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq-section">
        <div className="contact-container">
          <h2 className="contact-section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <h3 className="faq-question">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta-section">
        <div className="contact-container">
          <div className="cta-content">
            <h2>Ready to Transform Your Kitchen?</h2>
            <p>Visit us today and discover why thousands of customers trust Ezy Shopping for their kitchenware needs</p>
            <div className="cta-highlights">
              <div className="cta-highlight">
                <span className="highlight-icon">⭐</span>
                <span>Premium Quality Products</span>
              </div>
              <div className="cta-highlight">
                <span className="highlight-icon">💰</span>
                <span>Best Prices Guaranteed</span>
              </div>
              <div className="cta-highlight">
                <span className="highlight-icon">👨‍🍳</span>
                <span>Expert Advice Available</span>
              </div>
            </div>
            <div className="contact-actions">
              <a href="tel:9265595346" className="contact-action-button primary">
                📞 Call Now: 92655 95346
              </a>
              <a 
                href="https://maps.google.com/?q=Ezy+Shopping+Office+Bus+Stand+Chowk+Near+Tulsi+Dining+Hall+Upleta+Gujarat+360490" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact-action-button secondary"
              >
                📍 Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}