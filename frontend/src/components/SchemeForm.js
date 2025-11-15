import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { schemesAPI } from '../api';

function SchemeForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    scheme_name: '',
    description: '',
    eligibility_criteria: '',
    launch_date: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.scheme_name.trim()) errors.scheme_name = 'Scheme name is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.eligibility_criteria.trim()) errors.eligibility_criteria = 'Eligibility criteria is required';
    if (!formData.launch_date) errors.launch_date = 'Launch date is required';
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      await schemesAPI.create(formData);
      navigate('/schemes');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create scheme');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Create New Scheme</h1>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="scheme_name">Scheme Name *</label>
            <input
              type="text"
              id="scheme_name"
              name="scheme_name"
              className="form-control"
              value={formData.scheme_name}
              onChange={handleChange}
              placeholder="e.g., Fertilizer Subsidy Scheme"
            />
            {validationErrors.scheme_name && (
              <div style={{ color: '#f44336', fontSize: '14px', marginTop: '4px' }}>
                {validationErrors.scheme_name}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the scheme and its benefits"
              rows="4"
            />
            {validationErrors.description && (
              <div style={{ color: '#f44336', fontSize: '14px', marginTop: '4px' }}>
                {validationErrors.description}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="eligibility_criteria">Eligibility Criteria *</label>
            <textarea
              id="eligibility_criteria"
              name="eligibility_criteria"
              className="form-control"
              value={formData.eligibility_criteria}
              onChange={handleChange}
              placeholder="Define who is eligible for this scheme"
              rows="4"
            />
            {validationErrors.eligibility_criteria && (
              <div style={{ color: '#f44336', fontSize: '14px', marginTop: '4px' }}>
                {validationErrors.eligibility_criteria}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="launch_date">Launch Date *</label>
            <input
              type="date"
              id="launch_date"
              name="launch_date"
              className="form-control"
              value={formData.launch_date}
              onChange={handleChange}
            />
            {validationErrors.launch_date && (
              <div style={{ color: '#f44336', fontSize: '14px', marginTop: '4px' }}>
                {validationErrors.launch_date}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Scheme'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/schemes')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SchemeForm;
