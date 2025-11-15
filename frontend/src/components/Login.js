import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState('farmer'); // 'farmer' or 'admin'
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simple authentication logic (for demo purposes)
    // In production, implement actual authentication with backend API
    if (loginType === 'admin') {
      // Admin login validation
      if (formData.username === 'admin' && formData.password === 'admin123') {
        localStorage.setItem('userType', 'admin');
        localStorage.setItem('username', formData.username);
        navigate('/');
      } else {
        setError('Invalid admin credentials');
      }
    } else {
      // Farmer login validation
      if (formData.username && formData.password) {
        localStorage.setItem('userType', 'farmer');
        localStorage.setItem('username', formData.username);
        navigate('/');
      } else {
        setError('Invalid farmer credentials');
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🌱</div>
          <h2>Welcome Back!</h2>
          <p>Securely access your farmer data.</p>
        </div>

        {/* Login Type Selector */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button
            type="button"
            className={`btn ${loginType === 'farmer' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => setLoginType('farmer')}
          >
            👨‍🌾 Farmer Login
          </button>
          <button
            type="button"
            className={`btn ${loginType === 'admin' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1 }}
            onClick={() => setLoginType('admin')}
          >
            🔐 Admin Login
          </button>
        </div>

        {error && (
          <div className="error" style={{ marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">
              {loginType === 'admin' ? 'Admin Username' : 'Username or Email'}
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              placeholder={loginType === 'admin' ? 'Enter admin username' : 'Enter your username or email'}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          {loginType === 'admin' && (
            <div style={{ 
              background: '#fff3cd', 
              padding: '12px', 
              borderRadius: '6px', 
              marginBottom: '16px',
              fontSize: '14px',
              color: '#856404'
            }}>
              <strong>Demo Credentials:</strong><br />
              Username: admin<br />
              Password: admin123
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Login as {loginType === 'admin' ? 'Admin' : 'Farmer'}
          </button>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <Link to="/signup" style={{ color: '#4a7c59', textDecoration: 'none' }}>
              Don't have an account? Sign Up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
