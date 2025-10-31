import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Staff.css';

export default function StaffManager() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [saving, setSaving] = useState(false);

  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'staff',
    password: '',
    confirmPassword: ''
  });

  // Search state
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchStaff();
  }, []);

  async function fetchStaff() {
    try {
      setLoading(true);
      const res = await axios.get('/api/staff');
      setStaff(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError('Failed to load staff');
    } finally {
      setLoading(false);
    }
  }

  function openAddForm() {
    setFormData({
      name: '',
      email: '',
      category: 'staff',
      password: '',
      confirmPassword: ''
    });
    setEditingStaff(null);
    setShowForm(true);
  }

  function openEditForm(staffMember) {
    setFormData({
      name: staffMember.name || '',
      email: staffMember.email || '',
      category: staffMember.category || 'staff',
      password: '',
      confirmPassword: ''
    });
    setEditingStaff(staffMember);
    setShowForm(true);
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      alert('Please enter name');
      return;
    }
    if (!formData.email.trim()) {
      alert('Please enter email');
      return;
    }
    if (!editingStaff && !formData.password) {
      alert('Please enter password');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setSaving(true);
    try {
      let res;
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        category: formData.category
      };

      // Only include password if it's provided (for new staff or password change)
      if (formData.password) {
        payload.password = formData.password;
      }

      if (editingStaff) {
        const id = editingStaff._id || editingStaff.id;
        res = await axios.put(`/api/staff/${id}`, payload);
        setStaff(prev => prev.map(s => (s._id || s.id) === id ? res.data : s));
      } else {
        res = await axios.post('/api/staff', payload);
        setStaff(prev => [res.data, ...prev]);
      }

      setShowForm(false);
      setFormData({
        name: '',
        email: '',
        category: 'staff',
        password: '',
        confirmPassword: ''
      });
      setEditingStaff(null);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to save staff');
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteStaff(id) {
    if (!window.confirm('Are you sure you want to delete this staff member?')) return;
    
    try {
      await axios.delete(`/api/staff/${id}`);
      setStaff(prev => prev.filter(s => (s._id || s.id) !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  // Filter staff based on search
  const filteredStaff = staff.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase()) ||
    s.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="staff-manager-container">
      <div className="staff-manager-header">
        <h2 className="staff-manager-title">Staff Management</h2>
        <div>
          <button className="btn-add-staff" onClick={openAddForm}>
            Add Staff
          </button>
        </div>
      </div>

      <div className="filters-container">
        <input
          className="search-input"
          placeholder="Search by name, email or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <div className="loading-state loading-pulse">Loading staff...</div>}
      {error && <div className="error-state">{error}</div>}

      <div className="table-container">
        <table className="staff-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStaff.length === 0 && !loading && (
              <tr>
                <td colSpan={5} className="empty-state">
                  No staff members found
                </td>
              </tr>
            )}
            {filteredStaff.map((staffMember) => (
              <tr key={staffMember._id || staffMember.id}>
                <td>
                  <div className="staff-name">
                    {staffMember.name}
                  </div>
                </td>
                <td>{staffMember.email}</td>
                <td>
                  <span className={`category-badge ${staffMember.category}`}>
                    {staffMember.category}
                  </span>
                </td>
                <td>
                  <span className="status-badge active">
                    Active
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => openEditForm(staffMember)}
                      className="btn btn-edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteStaff(staffMember._id || staffMember.id)}
                      className="btn btn-delete"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Staff Modal */}
      {showForm && (
        <div className="modal-overlay">
          <form onSubmit={handleFormSubmit} className="modal-content">
            <h3 className="modal-header">
              {editingStaff ? 'Edit Staff Member' : 'Add New Staff'}
            </h3>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Password {!editingStaff && '*'}
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder={editingStaff ? "Leave blank to keep current" : "Enter password"}
                />
                {editingStaff && (
                  <div className="form-hint">
                    Leave blank to keep current password
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Confirm Password {!editingStaff && '*'}
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Confirm password"
                />
              </div>
            </div>

            <div className="modal-actions">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingStaff(null);
                }}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-save"
                disabled={saving}
              >
                {saving ? 'Saving...' : (editingStaff ? 'Update Staff' : 'Add Staff')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}