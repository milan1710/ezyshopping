import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Setup.css';

export default function Setup() {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract active tab from URL
  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('/staff')) return 'staff';
    if (path.includes('/statuses')) return 'statuses';
    if (path.includes('/settings')) return 'settings';
    if (path.includes('/payment')) return 'payment';
    if (path.includes('/shipping')) return 'shipping';
    return 'categories'; // default
  };

  const activeTab = getActiveTab();

  const menuItems = [
    { id: 'categories', label: 'Categories', icon: '📁', description: 'Manage product categories', path: '/setup/categories' },
    { id: 'staff', label: 'Staff Members', icon: '👥', description: 'Add and manage staff', path: '/setup/staff' },
    { id: 'statuses', label: 'Order Statuses', icon: '📊', description: 'Customize order statuses', path: '/setup/statuses' },
    { id: 'settings', label: 'Store Settings', icon: '⚙️', description: 'General store settings', path: '/setup/settings' },
    { id: 'payment', label: 'Payment Methods', icon: '💳', description: 'Configure payment options', path: '/setup/payment' },
    { id: 'shipping', label: 'Shipping', icon: '🚚', description: 'Shipping methods & rates', path: '/setup/shipping' }
  ];

  const handleTabClick = (path) => {
    navigate(path);
  };

  return (
    <div className="setup-container">
      <div className="setup-header">
        <div className="header-content">
          <div className="header-icon">⚙️</div>
          <div>
            <h1>Store Setup</h1>
            <p>Manage your store settings and configurations</p>
          </div>
        </div>
      </div>

      <div className="setup-content">
        {/* Sidebar */}
        <div className="setup-sidebar">
          <div className="sidebar-header">
            <h3>Configuration</h3>
            <div className="sidebar-divider"></div>
          </div>
          
          <div className="sidebar-items">
            {menuItems.map(item => (
              <div 
                key={item.id}
                className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleTabClick(item.path)}
              >
                <div className="item-icon">{item.icon}</div>
                <div className="item-content">
                  <div className="item-label">{item.label}</div>
                  <div className="item-description">{item.description}</div>
                </div>
                {activeTab === item.id && (
                  <div className="active-indicator"></div>
                )}
              </div>
            ))}
          </div>

          <div className="sidebar-footer">
            <div className="help-section">
              <div className="help-icon">❓</div>
              <span>Need help with setup?</span>
            </div>
          </div>
        </div>

        {/* Main Content Area - Now shows actual components based on route */}
        <div className="setup-main">
          {/* This will render the component based on current route */}
        </div>
      </div>
    </div>
  );
}