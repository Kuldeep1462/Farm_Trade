import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { farmersAPI, schemesAPI, schemeApplicationsAPI } from '../api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalFarmers: 0,
    activeSchemes: 0,
    pendingApplications: 0,
    approvedApplications: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch statistics with individual error handling
      const [farmersRes, schemesRes, applicationsRes] = await Promise.allSettled([
        farmersAPI.getStatistics().catch(() => ({ data: { total_farmers: 0 } })),
        schemesAPI.getStatistics().catch(() => ({ data: { total_schemes: 0 } })),
        schemeApplicationsAPI.getStatistics().catch(() => ({ 
          data: { pending: 0, approved: 0, rejected: 0, total: 0 } 
        })),
      ]);

      setStats({
        totalFarmers: farmersRes.status === 'fulfilled' ? farmersRes.value.data.total_farmers : 0,
        activeSchemes: schemesRes.status === 'fulfilled' ? schemesRes.value.data.total_schemes : 0,
        pendingApplications: applicationsRes.status === 'fulfilled' ? applicationsRes.value.data.pending : 0,
        approvedApplications: applicationsRes.status === 'fulfilled' ? applicationsRes.value.data.approved : 0,
      });
    } catch (err) {
      console.error('Error fetching statistics:', err);
      // Set default values on error
      setStats({
        totalFarmers: 0,
        activeSchemes: 0,
        pendingApplications: 0,
        approvedApplications: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  const userType = localStorage.getItem('userType');

  if (loading) {
    return <div className="container loading">Loading dashboard...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <div style={{ fontSize: '14px', color: '#666' }}>
          Welcome, {userType === 'admin' ? 'Administrator' : 'Farmer'} 👋
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Farmers Registered</h3>
          <div className="value">{stats.totalFarmers}</div>
        </div>
        <div className="stat-card">
          <h3>Active Schemes</h3>
          <div className="value">{stats.activeSchemes}</div>
        </div>
        <div className="stat-card">
          <h3>Pending Applications</h3>
          <div className="value">{stats.pendingApplications}</div>
        </div>
        <div className="stat-card">
          <h3>Approved Applications</h3>
          <div className="value">{stats.approvedApplications}</div>
        </div>
      </div>

      <div className="card">
        <h2>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
          <Link to="/farmers" className="btn btn-primary">View All Farmers</Link>
          <Link to="/schemes" className="btn btn-secondary">Browse Schemes</Link>
          {userType === 'admin' && (
            <Link to="/admin" className="btn btn-secondary">Admin Panel</Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
