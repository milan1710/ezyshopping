// StoreSettings.jsx
import React, { useState, useEffect } from 'react';
import './StoreSetting.css';

const StoreSettings = () => {
  const [settings, setSettings] = useState({
    storeName: 'My Store',
    storeEmail: 'contact@mystore.com',
    storePhone: '+1 (555) 123-4567',
    storeAddress: '123 Main Street, City, State 12345',
    currency: 'USD',
    timezone: 'UTC-5',
    dateFormat: 'MM/DD/YYYY',
    storeStatus: 'active',
    maintenanceMode: false,
    taxRate: 8.5,
    shippingCost: 5.99,
    freeShippingThreshold: 50,
    lowStockThreshold: 10,
    autoUpdateInventory: true,
    allowReturns: true,
    returnPeriod: 30,
    customerNotifications: true,
    adminNotifications: true,
    seoTitle: 'My Store - Best Products Online',
    seoDescription: 'Discover amazing products at great prices',
    metaKeywords: 'online store, shopping, products',
    socialFacebook: '',
    socialInstagram: '',
    socialTwitter: '',
    analyticsCode: '',
    paymentMethods: {
      creditCard: true,
      paypal: true,
      cashOnDelivery: false,
      bankTransfer: false
    }
  });

  const [activeTab, setActiveTab] = useState('general');
  const [isLoading, setIsLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('storeSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('paymentMethods.')) {
      const paymentMethod = name.split('.')[1];
      setSettings(prev => ({
        ...prev,
        paymentMethods: {
          ...prev.paymentMethods,
          [paymentMethod]: checked
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      localStorage.setItem('storeSettings', JSON.stringify(settings));
      setSaveMessage('Settings saved successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      setSaveMessage('Error saving settings. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetToDefaults = () => {
    if (window.confirm('Are you sure you want to reset all settings to default values?')) {
      const defaultSettings = {
        storeName: 'My Store',
        storeEmail: 'contact@mystore.com',
        storePhone: '+1 (555) 123-4567',
        storeAddress: '123 Main Street, City, State 12345',
        currency: 'USD',
        timezone: 'UTC-5',
        dateFormat: 'MM/DD/YYYY',
        storeStatus: 'active',
        maintenanceMode: false,
        taxRate: 8.5,
        shippingCost: 5.99,
        freeShippingThreshold: 50,
        lowStockThreshold: 10,
        autoUpdateInventory: true,
        allowReturns: true,
        returnPeriod: 30,
        customerNotifications: true,
        adminNotifications: true,
        seoTitle: 'My Store - Best Products Online',
        seoDescription: 'Discover amazing products at great prices',
        metaKeywords: 'online store, shopping, products',
        socialFacebook: '',
        socialInstagram: '',
        socialTwitter: '',
        analyticsCode: '',
        paymentMethods: {
          creditCard: true,
          paypal: true,
          cashOnDelivery: false,
          bankTransfer: false
        }
      };
      setSettings(defaultSettings);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'shipping', label: 'Shipping & Tax', icon: '🚚' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'seo', label: 'SEO & Social', icon: '🔍' },
    { id: 'payments', label: 'Payments', icon: '💳' },
    { id: 'advanced', label: 'Advanced', icon: '🔧' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="settings-section">
            <div className="section-header">
              <h3>Store Information</h3>
              <p>Basic store details and configuration</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="storeName">Store Name *</label>
                <input
                  type="text"
                  id="storeName"
                  name="storeName"
                  value={settings.storeName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="storeEmail">Store Email *</label>
                <input
                  type="email"
                  id="storeEmail"
                  name="storeEmail"
                  value={settings.storeEmail}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="storePhone">Store Phone</label>
                <input
                  type="tel"
                  id="storePhone"
                  name="storePhone"
                  value={settings.storePhone}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="storeAddress">Store Address</label>
                <textarea
                  id="storeAddress"
                  name="storeAddress"
                  value={settings.storeAddress}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="currency">Currency</label>
                <select
                  id="currency"
                  name="currency"
                  value={settings.currency}
                  onChange={handleInputChange}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="timezone">Timezone</label>
                <select
                  id="timezone"
                  name="timezone"
                  value={settings.timezone}
                  onChange={handleInputChange}
                >
                  <option value="UTC-5">EST (UTC-5)</option>
                  <option value="UTC-8">PST (UTC-8)</option>
                  <option value="UTC+0">GMT (UTC+0)</option>
                  <option value="UTC+5:30">IST (UTC+5:30)</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'shipping':
        return (
          <div className="settings-section">
            <div className="section-header">
              <h3>Shipping & Tax Settings</h3>
              <p>Configure shipping costs and tax rates</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="shippingCost">Standard Shipping Cost ($)</label>
                <input
                  type="number"
                  id="shippingCost"
                  name="shippingCost"
                  value={settings.shippingCost}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="freeShippingThreshold">Free Shipping Threshold ($)</label>
                <input
                  type="number"
                  id="freeShippingThreshold"
                  name="freeShippingThreshold"
                  value={settings.freeShippingThreshold}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="taxRate">Tax Rate (%)</label>
                <input
                  type="number"
                  id="taxRate"
                  name="taxRate"
                  value={settings.taxRate}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                  step="0.1"
                />
              </div>
            </div>
          </div>
        );

      case 'inventory':
        return (
          <div className="settings-section">
            <div className="section-header">
              <h3>Inventory Management</h3>
              <p>Stock and inventory preferences</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="lowStockThreshold">Low Stock Threshold</label>
                <input
                  type="number"
                  id="lowStockThreshold"
                  name="lowStockThreshold"
                  value={settings.lowStockThreshold}
                  onChange={handleInputChange}
                  min="1"
                />
                <span className="help-text">Get notified when stock falls below this number</span>
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="autoUpdateInventory"
                    name="autoUpdateInventory"
                    checked={settings.autoUpdateInventory}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="autoUpdateInventory">
                    Auto-update inventory after orders
                  </label>
                </div>
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="allowReturns"
                    name="allowReturns"
                    checked={settings.allowReturns}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="allowReturns">
                    Allow product returns
                  </label>
                </div>
                
                {settings.allowReturns && (
                  <div className="nested-field">
                    <label htmlFor="returnPeriod">Return Period (days)</label>
                    <input
                      type="number"
                      id="returnPeriod"
                      name="returnPeriod"
                      value={settings.returnPeriod}
                      onChange={handleInputChange}
                      min="1"
                      max="365"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="settings-section">
            <div className="section-header">
              <h3>Notification Settings</h3>
              <p>Manage email and system notifications</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="customerNotifications"
                    name="customerNotifications"
                    checked={settings.customerNotifications}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="customerNotifications">
                    Send order notifications to customers
                  </label>
                </div>
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="adminNotifications"
                    name="adminNotifications"
                    checked={settings.adminNotifications}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="adminNotifications">
                    Receive admin notifications for new orders
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      case 'seo':
        return (
          <div className="settings-section">
            <div className="section-header">
              <h3>SEO & Social Media</h3>
              <p>Optimize your store for search engines and social media</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group full-width">
                <label htmlFor="seoTitle">SEO Title</label>
                <input
                  type="text"
                  id="seoTitle"
                  name="seoTitle"
                  value={settings.seoTitle}
                  onChange={handleInputChange}
                  maxLength="60"
                />
                <span className="help-text">Recommended: 50-60 characters</span>
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="seoDescription">SEO Description</label>
                <textarea
                  id="seoDescription"
                  name="seoDescription"
                  value={settings.seoDescription}
                  onChange={handleInputChange}
                  rows="3"
                  maxLength="160"
                />
                <span className="help-text">Recommended: 150-160 characters</span>
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="metaKeywords">Meta Keywords</label>
                <input
                  type="text"
                  id="metaKeywords"
                  name="metaKeywords"
                  value={settings.metaKeywords}
                  onChange={handleInputChange}
                  placeholder="comma, separated, keywords"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="socialFacebook">Facebook URL</label>
                <input
                  type="url"
                  id="socialFacebook"
                  name="socialFacebook"
                  value={settings.socialFacebook}
                  onChange={handleInputChange}
                  placeholder="https://facebook.com/yourpage"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="socialInstagram">Instagram URL</label>
                <input
                  type="url"
                  id="socialInstagram"
                  name="socialInstagram"
                  value={settings.socialInstagram}
                  onChange={handleInputChange}
                  placeholder="https://instagram.com/yourpage"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="socialTwitter">Twitter URL</label>
                <input
                  type="url"
                  id="socialTwitter"
                  name="socialTwitter"
                  value={settings.socialTwitter}
                  onChange={handleInputChange}
                  placeholder="https://twitter.com/yourpage"
                />
              </div>
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="settings-section">
            <div className="section-header">
              <h3>Payment Methods</h3>
              <p>Enable or disable payment options</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="paymentMethods.creditCard"
                    name="paymentMethods.creditCard"
                    checked={settings.paymentMethods.creditCard}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="paymentMethods.creditCard">
                    Credit/Debit Cards
                  </label>
                </div>
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="paymentMethods.paypal"
                    name="paymentMethods.paypal"
                    checked={settings.paymentMethods.paypal}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="paymentMethods.paypal">
                    PayPal
                  </label>
                </div>
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="paymentMethods.cashOnDelivery"
                    name="paymentMethods.cashOnDelivery"
                    checked={settings.paymentMethods.cashOnDelivery}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="paymentMethods.cashOnDelivery">
                    Cash on Delivery
                  </label>
                </div>
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="paymentMethods.bankTransfer"
                    name="paymentMethods.bankTransfer"
                    checked={settings.paymentMethods.bankTransfer}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="paymentMethods.bankTransfer">
                    Bank Transfer
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      case 'advanced':
        return (
          <div className="settings-section">
            <div className="section-header">
              <h3>Advanced Settings</h3>
              <p>Technical and system configurations</p>
            </div>
            
            <div className="form-grid">
              <div className="form-group full-width">
                <label htmlFor="analyticsCode">Google Analytics Code</label>
                <textarea
                  id="analyticsCode"
                  name="analyticsCode"
                  value={settings.analyticsCode}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Paste your Google Analytics tracking code here"
                />
              </div>
              
              <div className="form-group full-width">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="maintenanceMode"
                    name="maintenanceMode"
                    checked={settings.maintenanceMode}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="maintenanceMode">
                    Enable Maintenance Mode
                  </label>
                </div>
                <span className="help-text">Store will be temporarily unavailable to customers</span>
              </div>
              
              <div className="form-group full-width">
                <div className="danger-zone">
                  <h4>Danger Zone</h4>
                  <p>Reset all settings to their default values</p>
                  <button 
                    type="button" 
                    className="btn-danger"
                    onClick={resetToDefaults}
                  >
                    Reset to Defaults
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="store-settings-container">
      <header className="settings-header">
        <h1>Store Settings</h1>
        <p>Manage your store configuration and preferences</p>
      </header>

      <div className="settings-layout">
        <aside className="settings-sidebar">
          <nav className="settings-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="nav-icon">{tab.icon}</span>
                <span className="nav-label">{tab.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="settings-content">
          <form onSubmit={handleSubmit}>
            {renderTabContent()}
            
            <div className="settings-actions">
              <button 
                type="button" 
                className="btn-secondary"
                onClick={resetToDefaults}
              >
                Reset Defaults
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
            
            {saveMessage && (
              <div className={`save-message ${saveMessage.includes('Error') ? 'error' : 'success'}`}>
                {saveMessage}
              </div>
            )}
          </form>
        </main>
      </div>
    </div>
  );
};

export default StoreSettings;