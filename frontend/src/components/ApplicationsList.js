import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { schemeApplicationsAPI } from '../api';

function ApplicationsList() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await schemeApplicationsAPI.getAll();
      setApplications(response.data.results || response.data);
    } catch (err) {
      setError('Failed to fetch applications');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'Pending': 'badge-warning',
      'Approved': 'badge-success',
      'Rejected': 'badge-danger',
    };
    return `badge ${badges[status] || 'badge-info'}`;
  };

  const filteredApplications = filterStatus === 'all' 
    ? applications 
    : applications.filter(app => app.status === filterStatus);

  if (loading) {
    return <div className="container loading">Loading applications...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Scheme Applications</h1>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button
            className={`btn ${filterStatus === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterStatus('all')}
          >
            All ({applications.length})
          </button>
          <button
            className={`btn ${filterStatus === 'Pending' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterStatus('Pending')}
          >
            Pending ({applications.filter(a => a.status === 'Pending').length})
          </button>
          <button
            className={`btn ${filterStatus === 'Approved' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterStatus('Approved')}
          >
            Approved ({applications.filter(a => a.status === 'Approved').length})
          </button>
          <button
            className={`btn ${filterStatus === 'Rejected' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilterStatus('Rejected')}
          >
            Rejected ({applications.filter(a => a.status === 'Rejected').length})
          </button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Farmer Name</th>
              <th>Scheme Name</th>
              <th>Application Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredApplications.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center' }}>
                  No applications found
                </td>
              </tr>
            ) : (
              filteredApplications.map((app) => (
                <tr key={app.id}>
                  <td>APP-{app.id}</td>
                  <td>{app.farmer_name}</td>
                  <td>{app.scheme_name}</td>
                  <td>{new Date(app.application_date).toLocaleDateString()}</td>
                  <td>
                    <span className={getStatusBadge(app.status)}>{app.status}</span>
                  </td>
                  <td>
                    <Link to={`/admin/applications/${app.id}/edit`} className="btn btn-primary">
                      Review
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ApplicationsList;
