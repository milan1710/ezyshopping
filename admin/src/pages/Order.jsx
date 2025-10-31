import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './OrderList.css';

export default function OrderList() {
  const PER_PAGE = 25;
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [staffOptions, setStaffOptions] = useState(['admin']);
  const [statusOptions, setStatusOptions] = useState(['new', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'returned']);

  const [search, setSearch] = useState('');
  const [selectedStaff, setSelectedStaff] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  async function fetchInitialData() {
    try {
      setLoading(true);
      setError(null);

      const promises = [
        api.get('/orders').catch(() => ({ data: [] })),
        api.get('/staff').catch(() => ({ data: [] })),
        api.get('/statuses').catch(() => ({ data: [] })),
      ];

      const [ordersRes, staffRes, statusRes] = await Promise.all(promises);

      const ordersData = Array.isArray(ordersRes.data) ? ordersRes.data : [];
      setOrders(ordersData);

      const staffData = Array.isArray(staffRes.data) ? staffRes.data : [];
      const staffNames = ['admin', ...staffData.map((s) => s.name || s.username || s)].filter(Boolean);
      setStaffOptions(['all', ...[...new Set(staffNames)]]);

      const statusData = Array.isArray(statusRes.data) ? statusRes.data : [];
      const statuses = statusData.length ? statusData : ['new', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'];
      if (!statuses.includes('new')) statuses.unshift('new');
      setStatusOptions(['all', ...[...new Set(statuses)]]);

    } catch (err) {
      console.error(err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  // Filtering logic (same as before)
  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      if (selectedStaff !== 'all') {
        const assigned = (order.assignedStaff || 'admin').toString().toLowerCase();
        if (assigned !== selectedStaff.toLowerCase()) return false;
      }

      if (selectedStatus !== 'all') {
        const st = (order.status || 'new').toString().toLowerCase();
        if (st !== selectedStatus.toLowerCase()) return false;
      }

      if (!q) return true;

      const name = ((order.shippingAddress && ((order.shippingAddress.firstName || '') + ' ' + (order.shippingAddress.lastName || ''))) || (order.customerName || order.name || '')).toString().toLowerCase();
      const mobile = (order.contact && order.contact.phone) || order.mobile || order.phone || '';
      const id = (order._id || order.id || '').toString().toLowerCase();
      const email = (order.email || '').toString().toLowerCase();

      return (
        name.includes(q) ||
        mobile.toString().toLowerCase().includes(q) ||
        id.includes(q) ||
        email.includes(q)
      );
    });
  }, [orders, search, selectedStaff, selectedStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PER_PAGE));
  const pageHasNext = page < totalPages;
  const paginated = filteredOrders.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function onSearchChange(e) {
    setPage(1);
    setSearch(e.target.value);
  }
  function onStaffChange(e) {
    setPage(1);
    setSelectedStaff(e.target.value);
  }
  function onStatusChange(e) {
    setPage(1);
    setSelectedStatus(e.target.value);
  }
  function handleNextPage() {
    if (pageHasNext) setPage(p => p + 1);
  }
  function handlePrevPage() {
    if (page > 1) setPage(p => p - 1);
  }

  function getCustomerName(order) {
    if (order.shippingAddress) {
      const s = order.shippingAddress;
      const full = ((s.firstName || '') + ' ' + (s.lastName || '')).trim();
      if (full) return full;
    }
    if (order.customerName) return order.customerName;
    if (order.name) return order.name;
    return 'Unknown';
  }
  function getMobile(order) {
    if (order.contact && order.contact.phone) return order.contact.phone;
    if (order.mobile) return order.mobile;
    if (order.phone) return order.phone;
    return 'N/A';
  }

  function handleViewOrder(id) {
    navigate(`/orders/${id}`);
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    try {
      await api.delete(`/orders/${id}`);
      setOrders(prev => prev.filter(o => (o._id || o.id) !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const d = new Date(dateString);
    return d.toLocaleString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  return (
    <div className="order-manager-container">
      <h2>Order Management</h2>

      <div className="filters-container">
        <input
          placeholder="Search name / mobile / order id / email..."
          value={search}
          onChange={onSearchChange}
          className="search-input"
        />

        <select value={selectedStaff} onChange={onStaffChange} className="filter-select">
          <option value="all">All Staff</option>
          {staffOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>

        <select value={selectedStatus} onChange={onStatusChange} className="filter-select">
          <option value="all">All Status</option>
          {statusOptions.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>

        <div className="count-display">
          <strong>Total: </strong>{orders.length} &nbsp;|&nbsp; <strong>Filtered: </strong>{filteredOrders.length}
        </div>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}

      <div className="table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Mobile</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Staff</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 && !loading && (
              <tr>
                <td colSpan={9} className="no-orders">No orders found</td>
              </tr>
            )}

            {paginated.map((order, idx) => {
              const id = order._id || order.id || `noid-${idx}`;
              const amount = order.total || order.totalAmount || order.amount || (order.items && order.items[0] && order.items[0].total) || 0;

              return (
                <tr key={id}>
                  <td>{(page - 1) * PER_PAGE + idx + 1}</td>
                  <td>#{(id.toString()).slice(-8).toUpperCase()}</td>
                  <td>{getCustomerName(order)}</td>
                  <td>{getMobile(order)}</td>
                  <td>₹{Number(amount).toFixed(2)}</td>
                  <td>
                    <span className={`status-badge status-${order.status || 'new'}`}>
                      {order.status || 'new'}
                    </span>
                  </td>
                  <td>{order.assignedStaff || 'admin'}</td>
                  <td>{formatDate(order.createdAt || order.orderDate)}</td>
                  <td className="actions">
                    <button 
                      onClick={() => handleViewOrder(id)}
                      className="view-button"
                    >
                      View/Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination controls */}
      <div className="pagination">
        <div>
          Page {page} of {totalPages}
        </div>
        <div>
          <button onClick={handlePrevPage} disabled={page === 1} className="page-button">Prev</button>
          <button onClick={handleNextPage} disabled={!pageHasNext} className="page-button">Next</button>
        </div>
      </div>
    </div>
  );
}