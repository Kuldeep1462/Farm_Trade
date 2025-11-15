import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { schemesAPI, schemeApplicationsAPI } from '../api';

function SchemeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchSchemeDetails();
  }, [id]);

  const fetchSchemeDetails = async () => {
    try {
      setLoading(true);
      const response = await schemesAPI.getOne(id);
      setScheme(response.data);
    } catch (err) {
      setError('Failed to fetch scheme details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    const username = localStorage.getItem('username');
    if (!username) {
      alert('Please login to apply for schemes');
      navigate('/login');
      return;
    }

    const applicationData = {
      farmer: 'd254e464-9059-450b-8b2e-8ac74de4afec', // Demo farmer ID
      scheme: id,
      status: 'Pending',
      notes: `Application submitted by ${username}`
    };

    try {
      setApplying(true);
      await schemeApplicationsAPI.create(applicationData);
      alert('Application submitted successfully! An admin will review your application.');
      navigate('/schemes');
    } catch (err) {
      console.error('Failed to apply:', err);
      if (err.response?.data) {
        if (err.response.data.non_field_errors) {
          alert('You have already applied for this scheme!');
        } else {
          const errorMsg = typeof err.response.data === 'string' 
            ? err.response.data 
            : JSON.stringify(err.response.data);
          alert('Failed to submit application: ' + errorMsg);
        }
      } else {
        alert('Failed to submit application. Please check the console for details.');
      }
      setApplying(false);
    }
  };

  const isSchemeExpired = (lastDate) => {
    if (!lastDate) return false;
    return new Date(lastDate) < new Date();
  };

  if (loading) {
    return <div className="container loading">Loading scheme details...</div>;
  }

  if (error) {
    return (
      <div className="container error">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate('/schemes')}>
          Back to Schemes
        </button>
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="container">
        <p>Scheme not found</p>
        <button className="btn btn-primary" onClick={() => navigate('/schemes')}>
          Back to Schemes
        </button>
      </div>
    );
  }

  const expired = isSchemeExpired(scheme.last_date);
  const userType = localStorage.getItem('userType');

  return (
    <div className="container">
      <button 
        className="btn" 
        onClick={() => navigate('/schemes')}
        style={{ marginBottom: '20px' }}
      >
        ← Back to Schemes
      </button>

      <div className="card" style={{ position: 'relative' }}>
        {expired && (
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: '#dc3545',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            EXPIRED
          </div>
        )}

        <h1 style={{ marginBottom: '24px', color: '#2c3e50' }}>{scheme.scheme_name}</h1>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ color: '#34495e', marginBottom: '12px' }}>📋 Description</h3>
          <p style={{ lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            {scheme.description}
          </p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ color: '#34495e', marginBottom: '12px' }}>✅ Eligibility Criteria</h3>
          <p style={{ lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            {scheme.eligibility_criteria}
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '24px',
          padding: '20px',
          background: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div>
            <h4 style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
              📅 Launch Date
            </h4>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#2c3e50' }}>
              {new Date(scheme.launch_date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          {scheme.last_date && (
            <div>
              <h4 style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
                ⏰ Last Date to Apply
              </h4>
              <p style={{ 
                fontSize: '18px', 
                fontWeight: 'bold', 
                color: expired ? '#dc3545' : '#28a745' 
              }}>
                {new Date(scheme.last_date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          )}

          <div>
            <h4 style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
              📊 Status
            </h4>
            <p style={{ 
              fontSize: '18px', 
              fontWeight: 'bold', 
              color: expired ? '#dc3545' : '#28a745' 
            }}>
              {expired ? 'Expired' : 'Active'}
            </p>
          </div>
        </div>

        {userType === 'farmer' && !expired && (
          <div style={{ marginTop: '30px' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleApply}
              disabled={applying}
              style={{ 
                padding: '12px 32px',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              {applying ? 'Submitting Application...' : '📝 Apply for This Scheme'}
            </button>
          </div>
        )}

        {expired && (
          <div style={{
            marginTop: '30px',
            padding: '16px',
            background: '#fff3cd',
            border: '1px solid #ffc107',
            borderRadius: '8px',
            color: '#856404'
          }}>
            <strong>⚠️ Notice:</strong> This scheme has expired and is no longer accepting applications.
          </div>
        )}
      </div>
    </div>
  );
}

export default SchemeDetails;
