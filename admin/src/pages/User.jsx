import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './User.css';

export default function UserManager() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [userOrders, setUserOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Search and filter states
  const [search, setSearch] = useState('');
  const [userType, setUserType] = useState('all');

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      setLoading(true);
      const res = await axios.get('/api/users');
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  }

  async function fetchUserOrders(userId) {
    try {
      setLoadingOrders(true);
      const res = await axios.get(`/api/users/${userId}/orders`);
      setUserOrders(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setUserOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  }

  function openUserDetails(user) {
    setSelectedUser(user);
    setShowUserDetails(true);
    fetchUserOrders(user._id || user.id);
  }

  function closeUserDetails() {
    setSelectedUser(null);
    setShowUserDetails(false);
    setUserOrders([]);
  }

  function getUserType(user) {
    if (user.role === 'admin' || user.role === 'staff') return 'staff';
    if (user.orders && user.orders.length > 0) return 'customer';
    return 'user';
  }

  function getTotalSpent(user) {
    if (!user.orders) return 0;
    return user.orders.reduce((total, order) => total + (order.totalAmount || 0), 0);
  }

  function getOrderStatusCounts(user) {
    if (!user.orders) return { total: 0, completed: 0, pending: 0, cancelled: 0 };
    
    return {
      total: user.orders.length,
      completed: user.orders.filter(order => order.status === 'completed' || order.status === 'delivered').length,
      pending: user.orders.filter(order => order.status === 'pending' || order.status === 'processing').length,
      cancelled: user.orders.filter(order => order.status === 'cancelled' || order.status === 'failed').length
    };
  }

  // Filter users based on search and type
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase()) ||
      user.phone?.toLowerCase().includes(search.toLowerCase()) ||
      user.address?.toLowerCase().includes(search.toLowerCase());

    const matchesType = 
      userType === 'all' || 
      (userType === 'customer' && getUserType(user) === 'customer') ||
      (userType === 'user' && getUserType(user) === 'user') ||
      (userType === 'staff' && getUserType(user) === 'staff');

    return matchesSearch && matchesType;
  });

  // Statistics
  const stats = {
    total: users.length,
    customers: users.filter(user => getUserType(user) === 'customer').length,
    users: users.filter(user => getUserType(user) === 'user').length,
    staff: users.filter(user => getUserType(user) === 'staff').length
  };

  return (
    <div className="user-manager-container">
      <div className="user-manager-header">
        <h2 className="user-manager-title">User Management</h2>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total Users</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.customers}</span>
            <span className="stat-label">Customers</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.users}</span>
            <span className="stat-label">Registered Users</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.staff}</span>
            <span className="stat-label">Staff</span>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-container">
        <div className="search-section">
          <input
            className="search-input"
            placeholder="Search by name, email, phone or address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-section">
          <select
            value={userType}
            onChange={(e) => setUserType(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Users</option>
            <option value="customer">Customers Only</option>
            <option value="user">Registered Users Only</option>
            <option value="staff">Staff Only</option>
          </select>
        </div>
      </div>

      {loading && <div className="loading-state loading-pulse">Loading users...</div>}
      {error && <div className="error-state">{error}</div>}

      {/* Users Grid */}
      <div className="users-grid">
        {filteredUsers.length === 0 && !loading && (
          <div className="empty-state">
            No users found
          </div>
        )}
        
        {filteredUsers.map((user) => {
          const userType = getUserType(user);
          const orderStats = getOrderStatusCounts(user);
          const totalSpent = getTotalSpent(user);

          return (
            <div key={user._id || user.id} className="user-card">
              <div className="user-card-header">
                <div className="user-avatar">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="user-info">
                  <h3 className="user-name">{user.name || 'No Name'}</h3>
                  <span className={`user-type ${userType}`}>
                    {userType.charAt(0).toUpperCase() + userType.slice(1)}
                  </span>
                </div>
              </div>

              <div className="user-details">
                <div className="detail-item">
                  <span className="detail-label">Email:</span>
                  <span className="detail-value">{user.email || 'Not provided'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Phone:</span>
                  <span className="detail-value">{user.phone || 'Not provided'}</span>
                </div>
                {user.address && (
                  <div className="detail-item">
                    <span className="detail-label">Address:</span>
                    <span className="detail-value address">{user.address}</span>
                  </div>
                )}
              </div>

              {userType === 'customer' && (
                <div className="user-stats">
                  <div className="stat-row">
                    <div className="mini-stat">
                      <span className="mini-stat-number">{orderStats.total}</span>
                      <span className="mini-stat-label">Total Orders</span>
                    </div>
                    <div className="mini-stat">
                      <span className="mini-stat-number">₹{totalSpent}</span>
                      <span className="mini-stat-label">Total Spent</span>
                    </div>
                  </div>
                  <div className="order-status-stats">
                    <span className="status-badge completed">{orderStats.completed} Completed</span>
                    <span className="status-badge pending">{orderStats.pending} Pending</span>
                    {orderStats.cancelled > 0 && (
                      <span className="status-badge cancelled">{orderStats.cancelled} Cancelled</span>
                    )}
                  </div>
                </div>
              )}

              <div className="user-actions">
                <button
                  onClick={() => openUserDetails(user)}
                  className="btn btn-view"
                >
                  View Details
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* User Details Modal */}
      {showUserDetails && selectedUser && (
        <div className="modal-overlay">
          <div className="modal-content user-details-modal">
            <div className="modal-header">
              <h3>User Details</h3>
              <button onClick={closeUserDetails} className="close-btn">×</button>
            </div>

            <div className="user-detail-content">
              {/* User Information */}
              <div className="detail-section">
                <h4 className="section-title">Personal Information</h4>
                <div className="detail-grid">
                  <div className="detail-field">
                    <label>Name</label>
                    <span>{selectedUser.name || 'Not provided'}</span>
                  </div>
                  <div className="detail-field">
                    <label>Email</label>
                    <span>{selectedUser.email || 'Not provided'}</span>
                  </div>
                  <div className="detail-field">
                    <label>Phone</label>
                    <span>{selectedUser.phone || 'Not provided'}</span>
                  </div>
                  <div className="detail-field">
                    <label>User Type</label>
                    <span className={`user-type-badge ${getUserType(selectedUser)}`}>
                      {getUserType(selectedUser).charAt(0).toUpperCase() + getUserType(selectedUser).slice(1)}
                    </span>
                  </div>
                  {selectedUser.address && (
                    <div className="detail-field full-width">
                      <label>Address</label>
                      <span>{selectedUser.address}</span>
                    </div>
                  )}
                  {selectedUser.createdAt && (
                    <div className="detail-field">
                      <label>Registered On</label>
                      <span>{new Date(selectedUser.createdAt).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Order History */}
              {getUserType(selectedUser) === 'customer' && (
                <div className="detail-section">
                  <h4 className="section-title">Order History</h4>
                  {loadingOrders ? (
                    <div className="loading-orders">Loading orders...</div>
                  ) : userOrders.length > 0 ? (
                    <div className="orders-list">
                      {userOrders.map((order) => (
                        <div key={order._id || order.id} className="order-item">
                          <div className="order-header">
                            <span className="order-id">Order #{order.orderId || order._id}</span>
                            <span className={`order-status ${order.status}`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="order-details">
                            <span className="order-date">
                              {new Date(order.createdAt || order.date).toLocaleDateString()}
                            </span>
                            <span className="order-amount">₹{order.totalAmount || 0}</span>
                          </div>
                          {order.items && (
                            <div className="order-items">
                              {order.items.slice(0, 2).map((item, index) => (
                                <span key={index} className="order-item-name">
                                  {item.name || item.title} × {item.quantity}
                                </span>
                              ))}
                              {order.items.length > 2 && (
                                <span className="more-items">
                                  +{order.items.length - 2} more items
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="no-orders">No orders found</div>
                  )}
                </div>
              )}

              {/* Activity Summary */}
              <div className="detail-section">
                <h4 className="section-title">Activity Summary</h4>
                <div className="activity-stats">
                  <div className="activity-stat">
                    <span className="stat-value">{getOrderStatusCounts(selectedUser).total}</span>
                    <span className="stat-label">Total Orders</span>
                  </div>
                  <div className="activity-stat">
                    <span className="stat-value">₹{getTotalSpent(selectedUser)}</span>
                    <span className="stat-label">Total Spent</span>
                  </div>
                  <div className="activity-stat">
                    <span className="stat-value">
                      {getOrderStatusCounts(selectedUser).completed}
                    </span>
                    <span className="stat-label">Completed</span>
                  </div>
                  <div className="activity-stat">
                    <span className="stat-value">
                      {getOrderStatusCounts(selectedUser).pending}
                    </span>
                    <span className="stat-label">Pending</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button onClick={closeUserDetails} className="btn-cancel">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}