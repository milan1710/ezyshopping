import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./RefundPolicy.css";

export default function RefundPolicy() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const refundSections = [
    {
      title: "1. Refund Eligibility",
      content: `Refunds are available under the following circumstances:
• Products returned within 7 days of purchase
• Defective or damaged products received
• Wrong product delivered
• Products not as described
• Return request approved by our team`
    },
    {
      title: "2. Refund Processing Time",
      content: `Once your return is approved, refunds are processed within:
• Cash payments: Instant refund at store
• UPI payments: 1-2 business days
• Credit/Debit cards: 3-5 business days
• Digital wallets: 1-3 business days
• Bank transfers: 3-7 business days`
    },
    {
      title: "3. Refund Methods",
      content: `Refunds are issued to the original payment method:
• Cash Purchases: Cash refund at our store
• UPI Payments: Refund to same UPI ID
• Card Payments: Refund to original card used
• Wallet Payments: Refund to same wallet account
• Online Transfers: Refund to source bank account`
    },
    {
      title: "4. Partial Refunds",
      content: `Partial refunds may be issued in the following cases:
• Products returned without original packaging
• Missing accessories or components
• Minor cosmetic damage caused by customer
• Products showing signs of use
• Return after 7-day period but within 15 days`
    },
    {
      title: "5. Non-Refundable Items",
      content: `The following are not eligible for refunds:
• Used or installed products
• Products without original packaging
• Customized or personalized items
• Products damaged due to misuse
• Sale or clearance items (unless defective)
• Gift cards or vouchers
• Products with broken seals`
    },
    {
      title: "6. Refund for Defective Products",
      content: `For defective products:
• Contact us within 24 hours of delivery
• Provide photos/videos of the defect
• We may arrange product pickup
• Full refund or replacement offered
• Refund includes original shipping charges`
    },
    {
      title: "7. Refund Denial Cases",
      content: `Refunds may be denied if:
• Product returned after 7 days
• No original receipt provided
• Product used or damaged by customer
• Missing parts or accessories
• Return without prior approval
• Products not purchased from Ezy Shopping`
    },
    {
      title: "8. Refund Status Tracking",
      content: `You can track your refund status by:
• Calling our customer service: 92655 95346
• Visiting our store with return receipt
• Emailing us at support@ezyshopping.site
• Providing your return reference number`
    },
    {
      title: "9. Currency and Amount",
      content: `All refunds are processed in Indian Rupees (INR):
• Refund amount equals purchase price
• Original shipping charges refunded for defective products
• No additional fees or charges deducted
• Tax amounts included in refund
• Currency conversion charges not applicable`
    },
    {
      title: "10. Refund Disputes",
      content: `In case of refund disputes:
• Contact our customer service first
• Provide all relevant documents
• We will investigate within 48 hours
• Escalate to store manager if unresolved
• Final decision rests with Ezy Shopping management`
    }
  ];

  const refundTimeline = [
    {
      stage: "Return Approval",
      time: "24 hours",
      description: "After product inspection at store"
    },
    {
      stage: "Refund Initiation",
      time: "Same day",
      description: "Once return is approved"
    },
    {
      stage: "Bank Processing",
      time: "1-7 days",
      description: "Depending on payment method"
    },
    {
      stage: "Amount Received",
      time: "Within 7 days",
      description: "Maximum processing time"
    }
  ];

  const paymentMethods = [
    {
      method: "Cash",
      refundTime: "Instant",
      process: "Visit store with receipt for immediate cash refund",
      icon: "💵"
    },
    {
      method: "UPI",
      refundTime: "1-2 days",
      process: "Refund to same UPI ID used for payment",
      icon: "📱"
    },
    {
      method: "Card",
      refundTime: "3-5 days",
      process: "Refund to original credit/debit card",
      icon: "💳"
    },
    {
      method: "Wallet",
      refundTime: "1-3 days",
      process: "Refund to same digital wallet account",
      icon: "👛"
    }
  ];

  const quickRefundFaq = [
    {
      question: "How long does refund take?",
      answer: "1-7 days depending on payment method"
    },
    {
      question: "Can I get cash refund for online payment?",
      answer: "No, refunds go to original payment method"
    },
    {
      question: "Is return shipping refunded?",
      answer: "Yes, for defective/wrong products"
    },
    {
      question: "What if refund doesn't appear?",
      answer: "Contact us with return reference number"
    }
  ];

  const lastUpdated = "January 1, 2024";

  return (
    <div className="refund-page-main">
      <Helmet>
        <title>Refund Policy - Ezy Shopping</title>
        <meta name="description" content="Read Ezy Shopping's Refund Policy. Learn about refund eligibility, processing times, payment methods, and refund tracking." />
        <link rel="canonical" href="/refund" />
      </Helmet>

      {/* Hero Section */}
      <section className="refund-hero-section">
        <div className="refund-container">
          <div className="refund-hero-content">
            <h1 className="refund-hero-title">Refund Policy</h1>
            <p className="refund-hero-subtitle">
              Quick and hassle-free refunds. Your money back guaranteed.
            </p>
            <div className="refund-highlights">
              <div className="refund-highlight">
                <span className="refund-highlight-icon">⚡</span>
                <span>Quick Processing</span>
              </div>
              <div className="refund-highlight">
                <span className="refund-highlight-icon">🔒</span>
                <span>Secure Transactions</span>
              </div>
              <div className="refund-highlight">
                <span className="refund-highlight-icon">💯</span>
                <span>Full Amount Refund</span>
              </div>
            </div>
            <div className="refund-update-info">
              <span className="refund-update-label">Last Updated:</span>
              <span className="refund-update-date">{lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick FAQ Section */}
      <section className="refund-faq-section">
        <div className="refund-container">
          <h2 className="refund-section-title">Quick Refund FAQs</h2>
          <div className="refund-faq-grid">
            {quickRefundFaq.map((faq, index) => (
              <div key={index} className="refund-faq-card">
                <h3 className="refund-faq-question">{faq.question}</h3>
                <p className="refund-faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section className="refund-methods-section">
        <div className="refund-container">
          <h2 className="refund-section-title">Refund Methods & Timelines</h2>
          <div className="refund-methods-grid">
            {paymentMethods.map((payment, index) => (
              <div key={index} className="refund-method-card">
                <div className="refund-method-icon">{payment.icon}</div>
                <h3 className="refund-method-name">{payment.method}</h3>
                <div className="refund-method-time">{payment.refundTime}</div>
                <p className="refund-method-process">{payment.process}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="refund-timeline-section">
        <div className="refund-container">
          <h2 className="refund-section-title">Refund Processing Timeline</h2>
          <div className="refund-timeline">
            {refundTimeline.map((stage, index) => (
              <div key={index} className="refund-timeline-item">
                <div className="refund-timeline-marker">
                  <div className="refund-timeline-number">{index + 1}</div>
                </div>
                <div className="refund-timeline-content">
                  <h3 className="refund-timeline-stage">{stage.stage}</h3>
                  <div className="refund-timeline-time">{stage.time}</div>
                  <p className="refund-timeline-description">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Policy Section */}
      <section className="refund-policy-section">
        <div className="refund-container">
          <div className="refund-policy-wrapper">
            <div className="refund-policy-intro">
              <p>
                At Ezy Shopping, we ensure transparent and prompt refund processing. 
                This policy outlines our refund procedures, timelines, and conditions 
                to help you understand how refunds work.
              </p>
            </div>

            <div className="refund-policy-sections">
              {refundSections.map((section, index) => (
                <div key={index} className="refund-policy-section">
                  <h2 className="refund-policy-section-title">{section.title}</h2>
                  <div className="refund-policy-section-content">
                    {section.content.split('\n').map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="refund-important-info">
              <h3>Important Refund Information</h3>
              <div className="refund-info-cards">
                <div className="refund-info-card">
                  <span className="refund-info-icon">📞</span>
                  <div className="refund-info-content">
                    <h4>Track Your Refund</h4>
                    <p>Call 92655 95346 with your return reference number</p>
                  </div>
                </div>
                <div className="refund-info-card">
                  <span className="refund-info-icon">📧</span>
                  <div className="refund-info-content">
                    <h4>Email Support</h4>
                    <p>Email us at support@ezyshopping.site for refund queries</p>
                  </div>
                </div>
                <div className="refund-info-card">
                  <span className="refund-info-icon">📍</span>
                  <div className="refund-info-content">
                    <h4>Store Visit</h4>
                    <p>Visit our store with receipt for immediate assistance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="refund-contact-section">
        <div className="refund-container">
          <div className="refund-contact-content">
            <h2>Refund Issues?</h2>
            <p>We're here to help resolve any refund-related concerns</p>
            <div className="refund-contact-options">
              <div className="refund-contact-option">
                <span className="refund-contact-icon">📞</span>
                <div className="refund-contact-info">
                  <h4>Call for Refund Status</h4>
                  <p>92655 95346</p>
                  <span className="refund-contact-note">Mon-Sat: 9AM-7PM</span>
                </div>
              </div>
              <div className="refund-contact-option">
                <span className="refund-contact-icon">📧</span>
                <div className="refund-contact-info">
                  <h4>Email Support</h4>
                  <p>support@ezyshopping.site</p>
                  <span className="refund-contact-note">24-48 hour response</span>
                </div>
              </div>
              <div className="refund-contact-option">
                <span className="refund-contact-icon">💬</span>
                <div className="refund-contact-info">
                  <h4>Visit Store</h4>
                  <p>Bus Stand Chowk, Upleta</p>
                  <span className="refund-contact-note">Instant resolution</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="refund-guarantee-section">
        <div className="refund-container">
          <div className="refund-guarantee-content">
            <h2>Our Refund Guarantee</h2>
            <p>We commit to processing your refund fairly and promptly</p>
            <div className="refund-guarantees">
              <div className="refund-guarantee-item">
                <span className="guarantee-item-icon">✅</span>
                <span>Transparent Process</span>
              </div>
              <div className="refund-guarantee-item">
                <span className="guarantee-item-icon">✅</span>
                <span>No Hidden Charges</span>
              </div>
              <div className="refund-guarantee-item">
                <span className="guarantee-item-icon">✅</span>
                <span>Full Amount Refund</span>
              </div>
              <div className="refund-guarantee-item">
                <span className="guarantee-item-icon">✅</span>
                <span>Quick Resolution</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}