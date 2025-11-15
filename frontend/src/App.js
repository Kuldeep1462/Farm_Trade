import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import FarmerList from './components/FarmerList';
import FarmerProfile from './components/FarmerProfile';
import SchemeList from './components/SchemeList';
import SchemeDetails from './components/SchemeDetails';
import AdminDashboard from './components/AdminDashboard';
import FarmerForm from './components/FarmerForm';
import SchemeForm from './components/SchemeForm';
import ApplicationEdit from './components/ApplicationEdit';
import ApplicationsList from './components/ApplicationsList';
import LandManagement from './components/LandManagement';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Login from './components/Login';
import Signup from './components/Signup';

// Protected Route Component
function ProtectedRoute({ children, adminOnly = false }) {
  const userType = localStorage.getItem('userType');
  
  if (!userType) {
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && userType !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
}

// Navbar Component
function Navbar() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState(localStorage.getItem('userType'));
  const [username, setUsername] = useState(localStorage.getItem('username'));

  useEffect(() => {
    // Listen for changes in localStorage
    const handleStorageChange = () => {
      setUserType(localStorage.getItem('userType'));
      setUsername(localStorage.getItem('username'));
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userType');
    localStorage.removeItem('username');
    setUserType(null);
    setUsername(null);
    navigate('/login');
  };

  if (!userType) {
    return null; // Don't show navbar on login page
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="logo">
          <span className="logo-icon">🌱</span>
          Farmtech
        </Link>
      </div>
      <ul className="navbar-menu">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/farmers">Farmers</Link></li>
        <li><Link to="/schemes">Schemes</Link></li>
        {userType === 'admin' && (
          <>
            <li><Link to="/applications">Applications</Link></li>
            <li><Link to="/admin">Admin</Link></li>
          </>
        )}
        <li>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '14px' }}>
              {userType === 'admin' ? '🔐' : '👨‍🌾'} {username}
            </span>
            <button 
              onClick={handleLogout}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                color: 'white',
                padding: '6px 12px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Logout
            </button>
          </div>
        </li>
      </ul>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/farmers" element={
            <ProtectedRoute>
              <FarmerList />
            </ProtectedRoute>
          } />
          
          <Route path="/farmers/:id" element={
            <ProtectedRoute>
              <FarmerProfile />
            </ProtectedRoute>
          } />
          
          <Route path="/schemes" element={
            <ProtectedRoute>
              <SchemeList />
            </ProtectedRoute>
          } />
          
          <Route path="/schemes/:id" element={
            <ProtectedRoute>
              <SchemeDetails />
            </ProtectedRoute>
          } />
          
          <Route path="/admin" element={
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/admin/farmers/new" element={
            <ProtectedRoute adminOnly={true}>
              <FarmerForm />
            </ProtectedRoute>
          } />
          
          <Route path="/admin/farmers/edit/:id" element={
            <ProtectedRoute adminOnly={true}>
              <FarmerForm />
            </ProtectedRoute>
          } />
          
          <Route path="/admin/schemes/new" element={
            <ProtectedRoute adminOnly={true}>
              <SchemeForm />
            </ProtectedRoute>
          } />
          
          <Route path="/admin/applications/:id/edit" element={
            <ProtectedRoute adminOnly={true}>
              <ApplicationEdit />
            </ProtectedRoute>
          } />
          
          <Route path="/applications" element={
            <ProtectedRoute adminOnly={true}>
              <ApplicationsList />
            </ProtectedRoute>
          } />
          
          <Route path="/land-parcels" element={
            <ProtectedRoute adminOnly={true}>
              <LandManagement />
            </ProtectedRoute>
          } />
          
          <Route path="/reports" element={
            <ProtectedRoute adminOnly={true}>
              <Reports />
            </ProtectedRoute>
          } />
          
          <Route path="/settings" element={
            <ProtectedRoute adminOnly={true}>
              <Settings />
            </ProtectedRoute>
          } />
          
          {/* Catch all - redirect to login if not authenticated */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
