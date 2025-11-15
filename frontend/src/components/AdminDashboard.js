import React from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  const adminSections = [
    {
      icon: '👨‍🌾',
      title: 'Manage Farmers',
      description: 'Add, edit, or remove farmer records',
      path: '/farmers',
      available: true,
    },
    {
      icon: '🏛️',
      title: 'Manage Schemes',
      description: 'Create and manage agricultural schemes',
      path: '/schemes',
      available: true,
    },
    {
      icon: '📋',
      title: 'Manage Applications',
      description: 'Review and process scheme applications',
      path: '/applications',
      available: true,
    },
    {
      icon: '🌾',
      title: 'Land Management',
      description: 'Track land parcels and crop data',
      path: '/land-parcels',
      available: true,
    },
    {
      icon: '📊',
      title: 'Reports',
      description: 'View analytics and generate reports',
      path: '/reports',
      available: true,
    },
    {
      icon: '⚙️',
      title: 'System Settings',
      description: 'Configure system preferences',
      path: '/settings',
      available: true,
    },
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h1>System Administration</h1>
      </div>

      <div className="card">
        <h2>Admin Control Panel</h2>
        <p style={{ color: '#666' }}>Manage all aspects of the Farmtech system</p>
      </div>

      <div className="admin-grid">
        {adminSections.map((section, index) => (
          <div
            key={index}
            className="admin-card"
            onClick={() => {
              if (section.available) {
                navigate(section.path);
              }
            }}
            style={{ cursor: section.available ? 'pointer' : 'not-allowed' }}
          >
            <div className="admin-card-icon">{section.icon}</div>
            <h3>{section.title}</h3>
            <p>{section.description}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '30px' }}>
        <h2>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/admin/farmers/new')}
          >
            + Add New Farmer
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/admin/schemes/new')}
          >
            + Create New Scheme
          </button>
          <button className="btn btn-secondary">
            📊 Generate Report
          </button>
          <button className="btn btn-secondary">
            📤 Export Data
          </button>
        </div>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2>System Logs</h2>
        <div style={{ background: '#f9f9f9', padding: '16px', borderRadius: '6px' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2025-11-03 10:30:15</td>
                <td>Admin</td>
                <td>Updated Farmer</td>
                <td>Raj Patel - Updated scheme application</td>
              </tr>
              <tr>
                <td>2025-11-03 09:15:22</td>
                <td>Admin</td>
                <td>Created Scheme</td>
                <td>Added new Fertilizer Subsidy Scheme</td>
              </tr>
              <tr>
                <td>2025-11-02 16:45:10</td>
                <td>System</td>
                <td>Data Backup</td>
                <td>Automated backup completed successfully</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
