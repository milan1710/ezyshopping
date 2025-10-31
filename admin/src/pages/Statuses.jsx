// Statuses.jsx
import React, { useState, useEffect } from 'react';
import './Statuses.css';

const Statuses = () => {
  const [statuses, setStatuses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingStatus, setEditingStatus] = useState(null);
  const [formData, setFormData] = useState({
    statusName: '',
    description: '',
    color: '#ff4c4c',
    isActive: true
  });

  // Predefined status colors
  const statusColors = [
    '#ff4c4c', '#3bbf7f', '#ff9b00', '#4c78ff', '#9c4cff', 
    '#4cc2ff', '#ff4c9c', '#4cff88', '#ffd24c', '#4cffd2'
  ];

  // Load statuses from localStorage on component mount
  useEffect(() => {
    const savedStatuses = localStorage.getItem('customStatuses');
    if (savedStatuses) {
      setStatuses(JSON.parse(savedStatuses));
    } else {
      // Add some default statuses
      const defaultStatuses = [
        { id: 1, statusName: 'New', description: 'New orders', color: '#ff4c4c', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 2, statusName: 'Call Not Pickup', description: 'Customer not picking up calls', color: '#ff9b00', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        { id: 3, statusName: 'Confirmed', description: 'Order confirmed by customer', color: '#3bbf7f', isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
      ];
      setStatuses(defaultStatuses);
      localStorage.setItem('customStatuses', JSON.stringify(defaultStatuses));
    }
  }, []);

  // Save statuses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('customStatuses', JSON.stringify(statuses));
  }, [statuses]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingStatus) {
      // Update existing status
      const updatedStatuses = statuses.map(status => 
        status.id === editingStatus.id 
          ? { ...status, ...formData, updatedAt: new Date().toISOString() }
          : status
      );
      setStatuses(updatedStatuses);
    } else {
      // Add new status
      const newStatus = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setStatuses([...statuses, newStatus]);
    }
    
    resetForm();
  };

  const handleEdit = (status) => {
    setFormData({
      statusName: status.statusName,
      description: status.description,
      color: status.color,
      isActive: status.isActive
    });
    setEditingStatus(status);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this status?')) {
      const updatedStatuses = statuses.filter(status => status.id !== id);
      setStatuses(updatedStatuses);
    }
  };

  const toggleStatusActive = (id) => {
    const updatedStatuses = statuses.map(status => 
      status.id === id 
        ? { ...status, isActive: !status.isActive, updatedAt: new Date().toISOString() }
        : status
    );
    setStatuses(updatedStatuses);
  };

  const resetForm = () => {
    setFormData({
      statusName: '',
      description: '',
      color: '#ff4c4c',
      isActive: true
    });
    setEditingStatus(null);
    setShowForm(false);
  };

  const getStatusCount = () => {
    return {
      total: statuses.length,
      active: statuses.filter(s => s.isActive).length,
      inactive: statuses.filter(s => !s.isActive).length
    };
  };

  const statusCount = getStatusCount();

  return (
    <div className="statuses-container">
      <header className="statuses-header">
        <h1>Custom Status Manager</h1>
        <p>Create and manage custom order statuses for your store</p>
      </header>

      <div className="statuses-stats">
        <div className="stat-card">
          <div className="stat-number">{statusCount.total}</div>
          <div className="stat-label">Total Statuses</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{color: '#3bbf7f'}}>{statusCount.active}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-number" style={{color: '#ff9b00'}}>{statusCount.inactive}</div>
          <div className="stat-label">Inactive</div>
        </div>
      </div>

      <div className="statuses-actions">
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Add New Status
        </button>
      </div>

      {showForm && (
        <div className="form-overlay">
          <div className="status-form">
            <div className="form-header">
              <h2>{editingStatus ? 'Edit Status' : 'Add New Status'}</h2>
              <button className="close-btn" onClick={resetForm}>×</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="statusName">Status Name *</label>
                <input
                  type="text"
                  id="statusName"
                  name="statusName"
                  value={formData.statusName}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., New, Call Not Pickup, Confirmed"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe what this status means"
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label htmlFor="color">Status Color</label>
                <div className="color-picker">
                  <input
                    type="color"
                    id="color"
                    name="color"
                    value={formData.color}
                    onChange={handleInputChange}
                    className="color-input"
                  />
                  <div className="color-presets">
                    {statusColors.map((color, index) => (
                      <button
                        key={index}
                        type="button"
                        className="color-preset"
                        style={{ backgroundColor: color }}
                        onClick={() => setFormData({...formData, color})}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="form-group">
                <div className="checkbox-group">
                  <input
                    type="checkbox"
                    id="isActive"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="isActive">Active Status</label>
                </div>
                <span className="help-text">Inactive statuses won't be available for new orders</span>
              </div>
              
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingStatus ? 'Update Status' : 'Add Status'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="statuses-list">
        {statuses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No Statuses Created Yet</h3>
            <p>Create your first custom status to get started</p>
            <button 
              className="btn-primary"
              onClick={() => setShowForm(true)}
            >
              Create Your First Status
            </button>
          </div>
        ) : (
          <div className="statuses-grid">
            {statuses.map(status => (
              <div key={status.id} className={`status-card ${!status.isActive ? 'inactive' : ''}`}>
                <div className="status-header">
                  <div className="status-info">
                    <div className="status-color" style={{ backgroundColor: status.color }}></div>
                    <div>
                      <h3>{status.statusName}</h3>
                      <div className="status-badge">
                        {status.isActive ? 'Active' : 'Inactive'}
                      </div>
                    </div>
                  </div>
                  <div className="status-actions">
                    <button 
                      className={`btn-toggle ${status.isActive ? 'active' : 'inactive'}`}
                      onClick={() => toggleStatusActive(status.id)}
                      title={status.isActive ? 'Deactivate' : 'Activate'}
                    >
                      {status.isActive ? '●' : '○'}
                    </button>
                    <button 
                      className="btn-edit"
                      onClick={() => handleEdit(status)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(status.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                
                {status.description && (
                  <p className="status-description">{status.description}</p>
                )}
                
                <div className="status-footer">
                  <span className="status-date">
                    Created: {new Date(status.createdAt).toLocaleDateString()}
                  </span>
                  {status.updatedAt !== status.createdAt && (
                    <span className="status-date">
                      Updated: {new Date(status.updatedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Statuses;