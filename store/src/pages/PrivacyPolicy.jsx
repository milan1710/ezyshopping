import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./PrivacyPolicy.css";

export default function PrivacyPolicy() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      title: "1. Information We Collect",
      content: `We collect information that you provide directly to us, including:
• Personal information (name, email, phone number) when you create an account or place an order
• Contact information when you reach out to our customer support
• Payment information necessary to process your transactions
• Delivery address information for order fulfillment`
    },
    {
      title: "2. How We Use Your Information",
      content: `We use the information we collect for various purposes, including to:
• Process and fulfill your orders for kitchenware products
• Provide, maintain, and improve our services
• Send you technical notices, updates, and support messages
• Respond to your comments, questions, and customer service requests
• Communicate with you about products, services, and promotional offers`
    },
    {
      title: "3. Information Sharing",
      content: `We do not sell, trade, or otherwise transfer your personal information to outside parties except in the following circumstances:
• With your consent
• To trusted third parties who assist us in operating our website and conducting our business
• When required by law or to protect our rights
• With delivery partners to fulfill your orders`
    },
    {
      title: "4. Data Security",
      content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.`
    },
    {
      title: "5. Data Retention",
      content: `We retain your personal information only for as long as necessary to fulfill the purposes for which we collected it, including for the purposes of satisfying any legal, accounting, or reporting requirements. Typically, we retain order information for 5 years for tax and business record purposes.`
    },
    {
      title: "6. Your Rights",
      content: `You have the right to:
• Access and receive a copy of your personal information
• Correct or update your personal information
• Request deletion of your personal information
• Object to processing of your personal information
• Data portability
To exercise these rights, please contact us using the information provided below.`
    },
    {
      title: "7. Cookies and Tracking",
      content: `We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.`
    },
    {
      title: "8. Third-Party Services",
      content: `We may employ third-party companies and individuals to facilitate our service, provide the service on our behalf, or assist us in analyzing how our service is used. These third parties have access to your personal information only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.`
    },
    {
      title: "9. Children's Privacy",
      content: `Our service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children under 13. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us.`
    },
    {
      title: "10. Changes to This Policy",
      content: `We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "last updated" date. You are advised to review this Privacy Policy periodically for any changes.`
    },
    {
      title: "11. Contact Us",
      content: `If you have any questions about this Privacy Policy, please contact us:
Ezy Shopping Office
Bus Stand Chowk, Near Tulsi Dining Hall
Upleta, Gujarat 360490
Phone: 92655 95346
Email: support@ezyshopping.site`
    }
  ];

  const dataPractices = [
    {
      icon: "🔒",
      title: "Data Protection",
      description: "We implement security measures to protect your personal information"
    },
    {
      icon: "📋",
      title: "Transparency",
      description: "We clearly explain how we collect and use your data"
    },
    {
      icon: "🚫",
      title: "No Selling",
      description: "We do not sell your personal information to third parties"
    },
    {
      icon: "👤",
      title: "Your Control",
      description: "You have rights to access and control your personal data"
    }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <div className="privacy-page-main">
      <Helmet>
        <title>Privacy Policy - Ezy Shopping</title>
        <meta name="description" content="Read Ezy Shopping's Privacy Policy. Learn how we collect, use, and protect your personal information when you use our services." />
        <link rel="canonical" href="/privacy" />
      </Helmet>

      {/* Hero Section */}
      <section className="privacy-hero-section">
        <div className="privacy-container">
          <div className="privacy-hero-content">
            <h1 className="privacy-hero-title">Privacy Policy</h1>
            <p className="privacy-hero-subtitle">
              Your privacy is important to us. Learn how we protect and manage your data.
            </p>
            <div className="privacy-update-info">
              <span className="privacy-update-label">Last Updated:</span>
              <span className="privacy-update-date">{lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Data Practices Section */}
      <section className="privacy-practices-section">
        <div className="privacy-container">
          <h2 className="privacy-section-title">Our Data Practices</h2>
          <div className="privacy-practices-grid">
            {dataPractices.map((practice, index) => (
              <div key={index} className="privacy-practice-card">
                <div className="privacy-practice-icon">{practice.icon}</div>
                <h3 className="privacy-practice-title">{practice.title}</h3>
                <p className="privacy-practice-description">{practice.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="privacy-content-section">
        <div className="privacy-container">
          <div className="privacy-content-wrapper">
            <div className="privacy-intro">
              <p>
                At Ezy Shopping, we are committed to protecting your privacy and ensuring the security 
                of your personal information. This Privacy Policy explains how we collect, use, disclose, 
                and safeguard your information when you visit our website or make a purchase from us.
              </p>
            </div>

            <div className="privacy-sections">
              {sections.map((section, index) => (
                <div key={index} className="privacy-section">
                  <h2 className="privacy-section-title">{section.title}</h2>
                  <div className="privacy-section-content">
                    {section.content.split('\n').map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="privacy-summary">
              <h3>Key Privacy Commitments</h3>
              <div className="privacy-commitments">
                <div className="privacy-commitment">
                  <span className="commitment-icon">✅</span>
                  <div className="commitment-content">
                    <h4>Minimal Data Collection</h4>
                    <p>We only collect information necessary to provide our services</p>
                  </div>
                </div>
                <div className="privacy-commitment">
                  <span className="commitment-icon">✅</span>
                  <div className="commitment-content">
                    <h4>Secure Storage</h4>
                    <p>Your data is stored securely with appropriate protection measures</p>
                  </div>
                </div>
                <div className="privacy-commitment">
                  <span className="commitment-icon">✅</span>
                  <div className="commitment-content">
                    <h4>Transparent Usage</h4>
                    <p>We clearly explain how and why we use your information</p>
                  </div>
                </div>
                <div className="privacy-commitment">
                  <span className="commitment-icon">✅</span>
                  <div className="commitment-content">
                    <h4>Your Control</h4>
                    <p>You can access, update, or delete your personal information</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="privacy-consent">
              <div className="privacy-consent-content">
                <h3>Your Consent</h3>
                <p>
                  By using our website and services, you consent to our Privacy Policy and agree to its terms. 
                  If you do not agree with this policy, please do not use our services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="privacy-contact-section">
        <div className="privacy-container">
          <div className="privacy-contact-content">
            <h2>Privacy Concerns?</h2>
            <p>We're here to address any questions about your data privacy</p>
            <div className="privacy-contact-options">
              <div className="privacy-contact-option">
                <span className="privacy-contact-icon">📞</span>
                <div className="privacy-contact-info">
                  <h4>Call Us</h4>
                  <p>92655 95346</p>
                  <span className="privacy-contact-note">For privacy-related inquiries</span>
                </div>
              </div>
              <div className="privacy-contact-option">
                <span className="privacy-contact-icon">📧</span>
                <div className="privacy-contact-info">
                  <h4>Email Us</h4>
                  <p>support@ezyshopping.site</p>
                  <span className="privacy-contact-note">For data access requests</span>
                </div>
              </div>
              <div className="privacy-contact-option">
                <span className="privacy-contact-icon">📍</span>
                <div className="privacy-contact-info">
                  <h4>Visit Us</h4>
                  <p>Bus Stand Chowk, Upleta</p>
                  <span className="privacy-contact-note">For in-person assistance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}