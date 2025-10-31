import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Read env values once (they are replaced at build time by Vite)
  const ADMIN_USERNAME = (import.meta.env.VITE_ADMIN_USERNAME ?? '').toString();
  const ADMIN_PASSWORD = (import.meta.env.VITE_ADMIN_PASSWORD ?? '').toString();
  const SHOW_DEMO_HINT = import.meta.env.VITE_SHOW_DEMO_HINT === 'true';

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simple client-side check using env values (INSECURE)
      // Trim to avoid accidental spaces
      if (formData.username.trim() === ADMIN_USERNAME && formData.password.trim() === ADMIN_PASSWORD) {
        // Mark logged in (you can change how you store this)
        // For demo: localStorage used. For real apps prefer secure httpOnly cookies and server auth.
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('user', JSON.stringify({
          username: formData.username.trim(),
          role: 'admin'
        }));

        // Redirect to dashboard or home
        navigate('/', { replace: true });
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-section">
          <img src="/logo.png" alt="Ezy Shopping" className="logo" onError={(e)=> e.target.style.display='none'} />
          <h1 className="brand-title">Ezy Shopping</h1>
          <p className="brand-subtitle">Admin Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <h2>Welcome Back</h2>
          <p>Please sign in to your account</p>

          {error && <div className="error-message">⚠ {error}</div>}

          <label className="form-label">Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Enter your username"
            disabled={loading}
            autoComplete="username"
          />

          <label className="form-label">Password</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Enter your password"
            disabled={loading}
            autoComplete="current-password"
          />

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          {SHOW_DEMO_HINT && (
            <div className="demo-hint">
              <div className="demo-title">Demo Credentials (from .env.production)</div>
              <div className="demo-credentials">
                <div>Username: <strong>{ADMIN_USERNAME}</strong></div>
                <div>Password: <strong>{ADMIN_PASSWORD}</strong></div>
              </div>
            </div>
          )}
        </form>

        <div className="login-footer">
          <p>&copy; {new Date().getFullYear()} Ezy Shopping. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
