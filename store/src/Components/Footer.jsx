import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo and Info */}
        <div className="footer-left">
          <img src={logo} alt="Ezy Shopping Logo" className="footer-logo" />
          <h2 className="footer-title">Ezy Shopping</h2>
          <p className="footer-description">
            Your one-stop destination for quality kitchenware and home
            essentials — trusted by thousands of happy customers!
          </p>
        </div>

        {/* Menu Links */}
        <div className="footer-links">
          <div className="footer-section">
            <h3>Information</h3>
            <ul>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Policies</h3>
            <ul>
              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/return">Return Policy</Link>
              </li>
              <li>
                <Link to="/refund">Refund Policy</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Support</h3>
            <ul>
              <li>
                <a href="mailto:support@ezyshopping.site">
                  support@ezyshopping.site
                </a>
              </li>
              <li>
                <a href="tel:+919265595346">+91 92655 95346</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ezy Shopping. All Rights Reserved.</p>
        <p>
          Made with ❤️ by <span className="footer-author">Milan</span>
        </p>
      </div>
    </footer>
  );
}
