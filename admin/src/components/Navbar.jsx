import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    // Clear authentication data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    
    // Redirect to login page
    navigate('/login');
  };

  const confirmLogout = () => {
    setShowLogoutConfirm(true);
  };

  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  // Close mobile menu when clicking on links
  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <img src={logo} alt="Ezy Shopping Logo" className="logo" />
            <h2 className="brand-name">Ezy Shopping</h2>
          </div>

          <div className={`nav-content ${isOpen ? "open" : ""}`}>
            <ul className="nav-links">
              <li>
                <Link to="/" onClick={closeMobileMenu}>
                  <span className="nav-icon">📊</span>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/order" onClick={closeMobileMenu}>
                  <span className="nav-icon">📦</span>
                  Orders
                </Link>
              </li>
              <li>
                <Link to="/product" onClick={closeMobileMenu}>
                  <span className="nav-icon">🛍️</span>
                  Products
                </Link>
              </li>
              <li>
                <Link to="/users" onClick={closeMobileMenu}>
                  <span className="nav-icon">👤</span>
                  Users
                </Link>
              </li>
              <li>
                <Link to="/setup" onClick={closeMobileMenu}>
                  <span className="nav-icon">⚙️</span>
                  Setup
                </Link>
              </li>
            </ul>

            <div className="nav-actions">
              <button 
                className="logout-btn"
                onClick={confirmLogout}
                title="Logout"
              >
                <span className="logout-icon">🚪</span>
                <span className="logout-text">Logout</span>
              </button>
            </div>
          </div>

          <div className="hamburger" onClick={toggleMenu}>
            {isOpen ? "✖" : "☰"}
          </div>
        </div>
      </nav>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="logout-modal-overlay">
          <div className="logout-modal">
            <div className="modal-header">
              <h3>Confirm Logout</h3>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to logout?</p>
            </div>
            <div className="modal-actions">
              <button 
                className="cancel-btn"
                onClick={cancelLogout}
              >
                Cancel
              </button>
              <button 
                className="confirm-logout-btn"
                onClick={handleLogout}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;