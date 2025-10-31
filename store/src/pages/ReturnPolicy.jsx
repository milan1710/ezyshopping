import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./ReturnPolicy.css";

export default function ReturnPolicy() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const returnSections = [
    {
      title: "1. Return Period",
      content: `We offer a 7-day return policy from the date of purchase. Products must be returned within 7 days of delivery for a full refund or exchange.`
    },
    {
      title: "2. Eligibility Conditions",
      content: `To be eligible for a return, your item must be:
• In the same condition that you received it
• Unused and in its original packaging
• Accompanied by the original receipt or proof of purchase
• Returned in the original product box with all accessories`
    },
    {
      title: "3. Non-Returnable Items",
      content: `The following items cannot be returned:
• Products that have been used, installed, or assembled
• Items without original packaging or tags
• Products damaged due to misuse or improper handling
• Personalized or custom-made kitchenware
• Products with broken seals (if applicable)
• Sale or clearance items (unless defective)`
    },
    {
      title: "4. Return Process",
      content: `To initiate a return:
1. Contact our customer service at 92655 95346
2. Provide your order details and reason for return
3. Bring the product to our store with original packaging and receipt
4. Our team will inspect the product
5. Once approved, refund will be processed within 3-5 business days`
    },
    {
      title: "5. Refund Methods",
      content: `Refunds will be issued to the original payment method:
• Cash purchases: Cash refund
• UPI payments: Refund to same UPI ID
• Card payments: Refund to original card (may take 5-7 business days)
• Digital wallets: Refund to same wallet account`
    },
    {
      title: "6. Defective Products",
      content: `If you receive a defective or damaged product:
• Contact us immediately within 24 hours of delivery
• Provide photos/videos of the defect
• We will arrange pickup or ask you to visit our store
• Replacement will be provided for the same product if available
• If replacement is not available, full refund will be issued`
    },
    {
      title: "7. Exchange Policy",
      content: `We offer exchanges for:
• Different size or color of the same product (subject to availability)
• Different product of equal value
• Exchange requests must be made within 7 days of purchase
• Price difference will be adjusted accordingly`
    },
    {
      title: "8. Return Shipping",
      content: `For returns due to our error (wrong item, defective product):
• We will bear the return shipping costs
• For change of mind returns:
• Customer is responsible for return shipping costs
• Products must be securely packaged to prevent damage during transit`
    },
    {
      title: "9. Inspection Process",
      content: `All returned products undergo quality inspection:
• Our team checks for signs of use, damage, or missing parts
• Inspection is completed within 24 hours of receiving the return
• You will be notified immediately after inspection
• Refund is processed only after successful inspection`
    },
    {
      title: "10. Warranty Claims",
      content: `For products under manufacturer warranty:
• Warranty claims are separate from return policy
• Contact us with warranty card and purchase proof
• We will guide you through manufacturer's warranty process
• Warranty does not cover normal wear and tear or misuse`
    }
  ];

  const quickFaq = [
    {
      question: "Can I return a used product?",
      answer: "No, products must be unused and in original condition for returns."
    },
    {
      question: "How long does refund take?",
      answer: "Refunds are processed within 3-5 business days after return approval."
    },
    {
      question: "Do I need original packaging?",
      answer: "Yes, original packaging and all accessories are required for returns."
    },
    {
      question: "Can I exchange for different product?",
      answer: "Yes, you can exchange for a different product of equal value within 7 days."
    }
  ];

  const returnSteps = [
    {
      step: "1",
      title: "Contact Us",
      description: "Call 92655 95346 or visit store with product and receipt"
    },
    {
      step: "2",
      title: "Product Inspection",
      description: "Our team verifies product condition and eligibility"
    },
    {
      step: "3",
      title: "Approval",
      description: "Return approved if all conditions are met"
    },
    {
      step: "4",
      title: "Refund/Exchange",
      description: "Choose refund or exchange as per your preference"
    }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <div className="return-page-main">
      <Helmet>
        <title>Return Policy - Ezy Shopping</title>
        <meta name="description" content="Read Ezy Shopping's Return Policy. Learn about our 7-day return window, eligibility conditions, refund process, and exchange options." />
        <link rel="canonical" href="/return" />
      </Helmet>

      {/* Hero Section */}
      <section className="return-hero-section">
        <div className="return-container">
          <div className="return-hero-content">
            <h1 className="return-hero-title">Return Policy</h1>
            <p className="return-hero-subtitle">
              Easy returns within 7 days. Your satisfaction is our priority.
            </p>
            <div className="return-highlights">
              <div className="return-highlight">
                <span className="highlight-icon">📅</span>
                <span>7-Day Return Window</span>
              </div>
              <div className="return-highlight">
                <span className="highlight-icon">💰</span>
                <span>Full Refund Guarantee</span>
              </div>
              <div className="return-highlight">
                <span className="highlight-icon">🔄</span>
                <span>Easy Exchange Options</span>
              </div>
            </div>
            <div className="return-update-info">
              <span className="return-update-label">Last Updated:</span>
              <span className="return-update-date">{lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick FAQ Section */}
      <section className="return-faq-section">
        <div className="return-container">
          <h2 className="return-section-title">Quick Return FAQs</h2>
          <div className="return-faq-grid">
            {quickFaq.map((faq, index) => (
              <div key={index} className="return-faq-card">
                <h3 className="return-faq-question">{faq.question}</h3>
                <p className="return-faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Return Process Steps */}
      <section className="return-steps-section">
        <div className="return-container">
          <h2 className="return-section-title">Simple Return Process</h2>
          <div className="return-steps-grid">
            {returnSteps.map((step, index) => (
              <div key={index} className="return-step-card">
                <div className="return-step-number">{step.step}</div>
                <h3 className="return-step-title">{step.title}</h3>
                <p className="return-step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Policy Section */}
      <section className="return-policy-section">
        <div className="return-container">
          <div className="return-policy-wrapper">
            <div className="return-policy-intro">
              <p>
                At Ezy Shopping, we want you to be completely satisfied with your purchase. 
                Our return policy is designed to be fair and transparent. Please read the 
                following terms carefully before initiating a return.
              </p>
            </div>

            <div className="return-policy-sections">
              {returnSections.map((section, index) => (
                <div key={index} className="return-policy-section">
                  <h2 className="return-policy-section-title">{section.title}</h2>
                  <div className="return-policy-section-content">
                    {section.content.split('\n').map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="return-important-notes">
              <h3>Important Notes</h3>
              <div className="return-notes-list">
                <div className="return-note">
                  <span className="note-icon">⚠️</span>
                  <span>Keep your purchase receipt safe - it's required for all returns</span>
                </div>
                <div className="return-note">
                  <span className="note-icon">⚠️</span>
                  <span>Do not use the product if you plan to return it</span>
                </div>
                <div className="return-note">
                  <span className="note-icon">⚠️</span>
                  <span>Original packaging must be intact and undamaged</span>
                </div>
                <div className="return-note">
                  <span className="note-icon">⚠️</span>
                  <span>Contact us immediately for defective products</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="return-contact-section">
        <div className="return-container">
          <div className="return-contact-content">
            <h2>Need Help with Returns?</h2>
            <p>Our customer service team is here to assist you</p>
            <div className="return-contact-options">
              <div className="return-contact-option">
                <span className="return-contact-icon">📞</span>
                <div className="return-contact-info">
                  <h4>Call for Returns</h4>
                  <p>92655 95346</p>
                  <span className="return-contact-note">Available 9AM-7PM</span>
                </div>
              </div>
              <div className="return-contact-option">
                <span className="return-contact-icon">📍</span>
                <div className="return-contact-info">
                  <h4>Visit Store</h4>
                  <p>Bus Stand Chowk, Upleta</p>
                  <span className="return-contact-note">Bring product & receipt</span>
                </div>
              </div>
              <div className="return-contact-option">
                <span className="return-contact-icon">⏰</span>
                <div className="return-contact-info">
                  <h4>Return Hours</h4>
                  <p>Mon-Sat: 9AM-8PM</p>
                  <span className="return-contact-note">Sun: 10AM-6PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="return-cta-section">
        <div className="return-container">
          <div className="return-cta-content">
            <h2>Happy Shopping!</h2>
            <p>We're committed to ensuring you have the best shopping experience with us</p>
            <div className="return-guarantees">
              <div className="return-guarantee">
                <span className="guarantee-icon">✅</span>
                <span>Quality Products</span>
              </div>
              <div className="return-guarantee">
                <span className="guarantee-icon">✅</span>
                <span>Easy Returns</span>
              </div>
              <div className="return-guarantee">
                <span className="guarantee-icon">✅</span>
                <span>Quick Refunds</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}