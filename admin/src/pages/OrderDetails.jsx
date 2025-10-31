import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './OrderDetails.css';

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editedOrder, setEditedOrder] = useState(null);

  useEffect(() => {
    fetchOrderAndProducts();
    // eslint-disable-next-line
  }, [id]);

  async function fetchOrderAndProducts() {
    if (!id) { setError('Missing id'); setLoading(false); return; }
    try {
      setLoading(true); 
      setError(null);
      
      // Fetch order and products simultaneously
      const [orderRes, productsRes] = await Promise.all([
        api.get(`/orders/${id}`),
        api.get('/products') // Adjust API endpoint as needed
      ]);
      
      const orderData = orderRes.data;
      const productsData = productsRes.data?.data || [];
      
      setOrder(orderData);
      setEditedOrder(orderData);
      setProducts(productsData);
      
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || err.message || 'Failed to fetch data');
    } finally { 
      setLoading(false); 
    }
  }

  // Get product details by matching price or other identifier
  const getProductDetails = (item) => {
    // Try to find product by matching price (since items don't have product ID)
    const product = products.find(p => 
      p.newPrice === item.price || 
      p.oldPrice === item.price ||
      p._id === item.productId
    );
    
    return product || {
      title: item.name || 'Unknown Product',
      sku: 'N/A',
      images: [],
      newPrice: item.price,
      stockQuantity: 0
    };
  };

  // Handle input changes for nested objects
  const handleInputChange = (path, value) => {
    setEditedOrder(prev => {
      const newData = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let current = newData;
      
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      
      current[keys[keys.length - 1]] = value;
      return newData;
    });
  };

  // Handle item changes
  const handleItemChange = (index, field, value) => {
    setEditedOrder(prev => {
      const newItems = [...prev.items];
      newItems[index] = { 
        ...newItems[index], 
        [field]: field === 'qty' || field === 'quantity' || field === 'price' ? parseFloat(value) || 0 : value 
      };
      
      // Auto-calculate total
      if (field === 'qty' || field === 'quantity' || field === 'price') {
        const quantity = field === 'qty' || field === 'quantity' ? parseFloat(value) || 0 : newItems[index].qty || newItems[index].quantity || 1;
        const price = field === 'price' ? parseFloat(value) || 0 : newItems[index].price || 0;
        newItems[index].total = quantity * price;
      }
      
      return { ...prev, items: newItems };
    });
  };

  // Add new item
  const handleAddItem = () => {
    setEditedOrder(prev => ({
      ...prev,
      items: [
        ...(prev.items || []),
        {
          name: 'New Item',
          qty: 1,
          price: 0,
          total: 0
        }
      ]
    }));
  };

  // Remove item
  const handleRemoveItem = (index) => {
    setEditedOrder(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  async function handleSave() {
    if (!editedOrder) return;
    setSaving(true);
    try {
      // Recalculate totals before saving
      const updatedOrder = {
        ...editedOrder,
        subtotal: editedOrder.items.reduce((sum, item) => sum + (item.total || 0), 0),
        total: editedOrder.items.reduce((sum, item) => sum + (item.total || 0), 0) + (editedOrder.shipping || 0)
      };

      const res = await api.put(`/orders/${id}`, updatedOrder);
      setOrder(res.data);
      setEditedOrder(res.data);
      alert('Order successfully updated!');
    } catch (err) {
      console.error(err);
      alert('Update failed: ' + (err?.response?.data?.message || err.message));
    } finally { 
      setSaving(false); 
    }
  }

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this order? This action cannot be undone.')) return;
    try {
      await api.delete(`/orders/${id}`);
      alert('Order deleted successfully');
      navigate('/order');
    } catch (err) {
      console.error(err);
      alert('Delete failed: ' + (err?.response?.data?.message || err.message));
    }
  }

  if (loading) return <div className="order-details-loading">Loading order details...</div>;
  if (error) return (
    <div className="order-details-error">
      <div className="error-message">Error: {error}</div>
      <button className="back-btn" onClick={() => navigate('/order')}>Back to Orders</button>
    </div>
  );
  if (!order) return <div className="order-details-error">No order data found</div>;

  // Get customer name from shipping address
  const customerName = order.shippingAddress ? 
    `${order.shippingAddress.firstName || ''} ${order.shippingAddress.lastName || ''}`.trim() : 
    'Unknown Customer';

  // Get mobile number from contact
  const mobile = order.contact?.phone || 'N/A';

  return (
    <div className="order-details-container">
      {/* Header Section */}
      <div className="order-details-header">
        <button className="back-button" onClick={() => navigate('/order')}>
          ← Back to Orders
        </button>
        <div className="header-title">
          <h1>Order #{(order._id || order.id || '').toString().slice(-8).toUpperCase()}</h1>
          <span className="order-date">
            {new Date(order.createdAt || order.orderDate || order.updatedAt).toLocaleString('en-IN')}
          </span>
        </div>
        <div className="header-actions">
          <button 
            className="save-button" 
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button 
            className="delete-button"
            onClick={handleDelete}
          >
            Delete Order
          </button>
        </div>
      </div>

      <div className="order-details-content">
        {/* Customer Information Section */}
        <div className="details-section">
          <h2>Customer Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                value={editedOrder.shippingAddress?.firstName || ''}
                onChange={(e) => handleInputChange('shippingAddress.firstName', e.target.value)}
                className="form-input"
                placeholder="First name"
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                value={editedOrder.shippingAddress?.lastName || ''}
                onChange={(e) => handleInputChange('shippingAddress.lastName', e.target.value)}
                className="form-input"
                placeholder="Last name"
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                value={editedOrder.contact?.phone || ''}
                onChange={(e) => handleInputChange('contact.phone', e.target.value)}
                className="form-input"
                placeholder="Mobile number"
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={editedOrder.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="form-input"
                placeholder="Email address"
              />
            </div>
          </div>
        </div>

        {/* Shipping Address Section */}
        <div className="details-section">
          <h2>Shipping Address</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Street Address</label>
              <textarea
                value={editedOrder.shippingAddress?.address || ''}
                onChange={(e) => handleInputChange('shippingAddress.address', e.target.value)}
                className="form-textarea"
                rows="3"
                placeholder="Enter complete address"
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                value={editedOrder.shippingAddress?.city || ''}
                onChange={(e) => handleInputChange('shippingAddress.city', e.target.value)}
                className="form-input"
                placeholder="City"
              />
            </div>

            <div className="form-group">
              <label>State</label>
              <input
                type="text"
                value={editedOrder.shippingAddress?.state || ''}
                onChange={(e) => handleInputChange('shippingAddress.state', e.target.value)}
                className="form-input"
                placeholder="State"
              />
            </div>

            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                value={editedOrder.shippingAddress?.pincode || ''}
                onChange={(e) => handleInputChange('shippingAddress.pincode', e.target.value)}
                className="form-input"
                placeholder="Pincode"
              />
            </div>
          </div>
        </div>

        {/* Order Items Section */}
        <div className="details-section">
          <div className="section-header">
            <h2>Order Items</h2>
            <button className="add-item-button" onClick={handleAddItem}>
              + Add Item
            </button>
          </div>
          
          {editedOrder.items && editedOrder.items.length > 0 ? (
            <div className="items-container">
              {editedOrder.items.map((item, index) => {
                const product = getProductDetails(item);
                const imageUrl = product.images && product.images.length > 0 
                  ? `http://localhost:5000${product.images[0]}` 
                  : null;

                return (
                  <div key={index} className="order-item-card">
                    <div className="item-header">
                      <span className="item-number">Item {index + 1}</span>
                      <button 
                        className="remove-item-button"
                        onClick={() => handleRemoveItem(index)}
                      >
                        × Remove
                      </button>
                    </div>
                    
                    <div className="item-content">
                      <div className="item-image-section">
                        <div className="item-image">
                          {imageUrl ? (
                            <img src={imageUrl} alt={product.title} />
                          ) : (
                            <div className="no-image">No Image</div>
                          )}
                        </div>
                        <div className="item-basic-info">
                          <div className="product-title">{product.title}</div>
                          <div className="product-sku">SKU: {product.sku}</div>
                        </div>
                      </div>

                      <div className="item-details-grid">
                        <div className="form-group">
                          <label>Product Name</label>
                          <input
                            type="text"
                            value={item.name || product.title}
                            onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                            className="form-input"
                            placeholder="Product name"
                          />
                        </div>

                        <div className="form-group">
                          <label>SKU Code</label>
                          <input
                            type="text"
                            value={product.sku}
                            className="form-input"
                            placeholder="SKU"
                            readOnly
                          />
                        </div>

                        <div className="form-group">
                          <label>Quantity</label>
                          <input
                            type="number"
                            value={item.qty || item.quantity || 1}
                            onChange={(e) => handleItemChange(index, 'qty', e.target.value)}
                            className="form-input"
                            min="1"
                          />
                        </div>

                        <div className="form-group">
                          <label>Price (₹)</label>
                          <input
                            type="number"
                            value={item.price || 0}
                            onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                            className="form-input"
                            step="0.01"
                            min="0"
                          />
                        </div>

                        <div className="form-group">
                          <label>Total (₹)</label>
                          <input
                            type="number"
                            value={((item.qty || item.quantity || 1) * (item.price || 0)).toFixed(2)}
                            className="form-input total-input"
                            readOnly
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="no-items">
              <p>No items in this order</p>
              <button className="add-item-button" onClick={handleAddItem}>
                + Add First Item
              </button>
            </div>
          )}
        </div>

        {/* Order Summary Section */}
        <div className="details-section">
          <h2>Order Summary</h2>
          <div className="order-summary-grid">
            <div className="summary-item">
              <label>Subtotal</label>
              <span className="summary-value">
                ₹{editedOrder.items?.reduce((sum, item) => sum + (item.total || 0), 0).toFixed(2)}
              </span>
            </div>
            <div className="summary-item">
              <label>Shipping</label>
              <input
                type="number"
                value={editedOrder.shipping || 0}
                onChange={(e) => handleInputChange('shipping', parseFloat(e.target.value))}
                className="form-input small"
                step="0.01"
                min="0"
              />
            </div>
            <div className="summary-item total">
              <label>Total Amount</label>
              <span className="summary-value total">
                ₹{((editedOrder.items?.reduce((sum, item) => sum + (item.total || 0), 0) || 0) + (editedOrder.shipping || 0)).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Order Management Section */}
        <div className="details-section">
          <h2>Order Management</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Order Status</label>
              <select
                value={editedOrder.status || 'new'}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="form-select"
              >
                <option value="new">New</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
                <option value="returned">Returned</option>
              </select>
            </div>

            <div className="form-group">
              <label>Assigned Staff</label>
              <input
                type="text"
                value={editedOrder.assignedStaff || 'admin'}
                onChange={(e) => handleInputChange('assignedStaff', e.target.value)}
                className="form-input"
                placeholder="Staff member name"
              />
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <select
                value={editedOrder.paymentMethod || 'COD'}
                onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                className="form-select"
              >
                <option value="COD">Cash on Delivery</option>
                <option value="online">Online Payment</option>
                <option value="card">Card Payment</option>
                <option value="upi">UPI</option>
                <option value="wallet">Wallet</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notes Section */}
        <div className="details-section">
          <h2>Additional Notes</h2>
          <div className="form-group full-width">
            <textarea
              value={editedOrder.notes || ''}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              className="form-textarea"
              rows="4"
              placeholder="Add any special instructions, customer preferences, or internal notes..."
            />
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="order-details-footer">
        <button 
          className="save-button large" 
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Saving Changes...' : 'Save All Changes'}
        </button>
        <button 
          className="cancel-button"
          onClick={() => navigate('/order')}
        >
          Cancel
        </button>
      </div>

      {/* Debug Section */}
      <div className="debug-section">
        <details>
          <summary>Debug Information (Raw Data)</summary>
          <pre className="debug-pre">{JSON.stringify(editedOrder, null, 2)}</pre>
        </details>
      </div>
    </div>
  );
}