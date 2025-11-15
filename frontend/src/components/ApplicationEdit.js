import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { schemeApplicationsAPI } from '../api';

function ApplicationEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    status: 'Pending',
    notes: '',
  });
  const [applicationDetails, setApplicationDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchApplicationData();
  }, [id]);

  const fetchApplicationData = async () => {
    try {
      setLoading(true);
      const response = await schemeApplicationsAPI.getOne(id);
      setApplicationDetails(response.data);
      setFormData({
        status: response.data.status,
        notes: response.data.notes || '',
      });
    } catch (err) {
      setError('Failed to fetch application data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError(null);

      await schemeApplicationsAPI.patch(id, formData);
      navigate(`/farmers/${applicationDetails.farmer}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update application');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="container loading">Loading application...</div>;
  }

  if (error && !applicationDetails) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Edit Scheme Application</h1>
      </div>

      {error && <div className="error">{error}</div>}

      {applicationDetails && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h2>Application Details</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Farmer</label>
              <div className="value">{applicationDetails.farmer_name}</div>
            </div>
            <div className="detail-item">
              <label>Scheme</label>
              <div className="value">{applicationDetails.scheme_name}</div>
            </div>
            <div className="detail-item">
              <label>Application Date</label>
              <div className="value">
                {new Date(applicationDetails.application_date).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <h2>Update Application Status</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="status">Status *</label>
            <select
              id="status"
              name="status"
              className="form-control"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              className="form-control"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any comments or notes about this application"
              rows="5"
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Update Application'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationEdit;
