import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./TermsAndConditions.css";

export default function TermsAndConditions() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `By accessing and using Ezy Shopping ("the Website"), you accept and agree to be bound by the terms and provision of this agreement.`
    },
    {
      title: "2. Use of Website",
      content: `You agree to use the Website only for lawful purposes and in a way that does not infringe the rights of, restrict or inhibit anyone else's use and enjoyment of the Website.`
    },
    {
      title: "3. Products and Services",
      content: `All kitchenware products displayed on our website are subject to availability. We reserve the right to discontinue any product at any time. Prices are subject to change without notice.`
    },
    {
      title: "4. Orders and Payment",
      content: `When you place an order, you are offering to purchase a product subject to these Terms and Conditions. All orders are subject to availability and confirmation of the order price. We accept various payment methods including cash on delivery, UPI, and card payments.`
    },
    {
      title: "5. Delivery",
      content: `We deliver within Upleta city limits. Delivery times are estimates only and are not guaranteed. Risk of loss and title for items purchased from this Website pass to you upon delivery of the items to the carrier.`
    },
    {
      title: "6. Returns and Refunds",
      content: `We accept returns within 7 days of purchase. Products must be unused, in original packaging, and accompanied by the original receipt. Refunds will be processed within 7-10 business days after we receive the returned product.`
    },
    {
      title: "7. Warranty",
      content: `Most of our products come with manufacturer's warranty. Warranty periods vary by product. Please retain your purchase receipt for warranty claims. Warranty covers manufacturing defects only and does not cover damage due to misuse or normal wear and tear.`
    },
    {
      title: "8. Intellectual Property",
      content: `All content included on this Website, such as text, graphics, logos, images, and software, is the property of Ezy Shopping or its content suppliers and protected by international copyright laws.`
    },
    {
      title: "9. User Accounts",
      content: `If you create an account on our Website, you are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer. You agree to accept responsibility for all activities that occur under your account or password.`
    },
    {
      title: "10. Limitation of Liability",
      content: `Ezy Shopping shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use or inability to use the service or products.`
    },
    {
      title: "11. Governing Law",
      content: `These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes relating to these terms and conditions will be subject to the exclusive jurisdiction of the courts of Upleta, Gujarat.`
    },
    {
      title: "12. Changes to Terms",
      content: `We reserve the right to modify these terms and conditions at any time. Changes will be effective immediately upon posting to the Website. Your continued use of the Website following the posting of changes constitutes your acceptance of such changes.`
    },
    {
      title: "13. Contact Information",
      content: `For any questions regarding these Terms and Conditions, please contact us at:\nEzy Shopping Office, Bus Stand Chowk, Near Tulsi Dining Hall, Upleta, Gujarat 360490\nPhone: 92655 95346\nEmail: support@ezyshopping.site`
    }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <div className="terms-page-main">
      <Helmet>
        <title>Terms and Conditions - Ezy Shopping</title>
        <meta name="description" content="Read Ezy Shopping's Terms and Conditions. Understand our policies regarding orders, payments, delivery, returns, and product warranties." />
        <link rel="canonical" href="/terms" />
      </Helmet>

      {/* Hero Section */}
      <section className="terms-hero-section">
        <div className="terms-container">
          <div className="terms-hero-content">
            <h1 className="terms-hero-title">Terms and Conditions</h1>
            <p className="terms-hero-subtitle">
              Please read these terms carefully before using our services
            </p>
            <div className="terms-update-info">
              <span className="update-label">Last Updated:</span>
              <span className="update-date">{lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="terms-content-section">
        <div className="terms-container">
          <div className="terms-content-wrapper">
            <div className="terms-intro">
              <p>
                Welcome to Ezy Shopping. These terms and conditions outline the rules and regulations 
                for the use of Ezy Shopping's Website and services. By accessing this website, we assume 
                you accept these terms and conditions in full.
              </p>
            </div>

            <div className="terms-sections">
              {sections.map((section, index) => (
                <div key={index} className="terms-section">
                  <h2 className="terms-section-title">{section.title}</h2>
                  <div className="terms-section-content">
                    {section.content.split('\n').map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="terms-summary">
              <h3>Important Points to Remember:</h3>
              <div className="summary-points">
                <div className="summary-point">
                  <span className="point-icon">📝</span>
                  <span>Read all terms before making a purchase</span>
                </div>
                <div className="summary-point">
                  <span className="point-icon">🔄</span>
                  <span>7-day return policy with original packaging</span>
                </div>
                <div className="summary-point">
                  <span className="point-icon">🛡️</span>
                  <span>Manufacturer warranty applies to most products</span>
                </div>
                <div className="summary-point">
                  <span className="point-icon">📞</span>
                  <span>Contact us for any clarification at 92655 95346</span>
                </div>
              </div>
            </div>

            <div className="terms-acknowledgement">
              <p>
                <strong>By using our website and services, you acknowledge that you have read, 
                understood, and agree to be bound by these Terms and Conditions.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="terms-contact-section">
        <div className="terms-container">
          <div className="terms-contact-content">
            <h2>Questions About Our Terms?</h2>
            <p>We're here to help you understand our policies better</p>
            <div className="contact-options">
              <div className="contact-option">
                <span className="contact-icon">📞</span>
                <div className="contact-info">
                  <h4>Call Us</h4>
                  <p>92655 95346</p>
                </div>
              </div>
              <div className="contact-option">
                <span className="contact-icon">📍</span>
                <div className="contact-info">
                  <h4>Visit Store</h4>
                  <p>Bus Stand Chowk, Upleta</p>
                </div>
              </div>
              <div className="contact-option">
                <span className="contact-icon">📧</span>
                <div className="contact-info">
                  <h4>Email Us</h4>
                  <p>support@ezyshopping.site</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}