import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { schemesAPI, schemeApplicationsAPI } from '../api';

function SchemeList() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [applyingTo, setApplyingTo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      setLoading(true);
      const response = await schemesAPI.getAll();
      setSchemes(response.data.results || response.data);
    } catch (err) {
      setError('Failed to fetch schemes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSchemes = schemes.filter(scheme =>
    scheme.scheme_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApply = async (schemeId) => {
    const username = localStorage.getItem('username');
    if (!username) {
      alert('Please login to apply for schemes');
      navigate('/login');
      return;
    }

    const applicationData = {
      farmer: 'd254e464-9059-450b-8b2e-8ac74de4afec', // Demo farmer ID
      scheme: schemeId,
      status: 'Pending',
      notes: `Application submitted by ${username}`
    };

    console.log('Submitting application:', applicationData);

    try {
      setApplyingTo(schemeId);
      const response = await schemeApplicationsAPI.create(applicationData);
      console.log('Application created successfully:', response.data);
      
      alert('Application submitted successfully! An admin will review your application.');
      setApplyingTo(null);
    } catch (err) {
      console.error('Failed to apply:', err);
      console.error('Error response:', err.response);
      if (err.response?.data) {
        console.error('Error details:', err.response.data);
        // Check if it's a duplicate application error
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
      setApplyingTo(null);
    }
  };

  const handleViewDetails = (scheme) => {
    navigate(`/schemes/${scheme.id}`);
  };

  const isSchemeExpired = (lastDate) => {
    if (!lastDate) return false;
    return new Date(lastDate) < new Date();
  };

  if (loading) {
    return <div className="container loading">Loading schemes...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  const userType = localStorage.getItem('userType');

  return (
    <div className="container">
      <div className="page-header">
        <h1>Available Agricultural Schemes</h1>
        {userType === 'admin' && (
          <Link to="/admin/schemes/new" className="btn btn-primary">+ Add New Scheme</Link>
        )}
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search schemes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control"
        />
      </div>

      <div className="grid-2">
        {filteredSchemes.length === 0 ? (
          <div className="card">
            <p>No schemes found</p>
          </div>
        ) : (
          filteredSchemes.map((scheme) => {
            const expired = isSchemeExpired(scheme.last_date);
            return (
              <div key={scheme.id} className="scheme-card" style={{ 
                opacity: expired ? 0.7 : 1,
                position: 'relative'
              }}>
                {expired && (
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: '#dc3545',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    EXPIRED
                  </div>
                )}
                <h3>{scheme.scheme_name}</h3>
                <p>{scheme.description}</p>
                <div style={{ marginTop: '12px', fontSize: '14px', color: '#666' }}>
                  <strong>Eligibility:</strong> {scheme.eligibility_criteria}
                </div>
                <div style={{ marginTop: '8px', fontSize: '14px', color: '#666' }}>
                  <strong>Launch Date:</strong> {new Date(scheme.launch_date).toLocaleDateString()}
                </div>
                {scheme.last_date && (
                  <div style={{ 
                    marginTop: '8px', 
                    fontSize: '14px', 
                    color: expired ? '#dc3545' : '#28a745',
                    fontWeight: 'bold'
                  }}>
                    <strong>Last Date to Apply:</strong> {new Date(scheme.last_date).toLocaleDateString()}
                  </div>
                )}
                <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
                  {userType === 'farmer' && !expired && (
                    <button 
                      className="btn btn-primary" 
                      onClick={() => handleApply(scheme.id)}
                      disabled={applyingTo === scheme.id}
                      style={{ flex: 1 }}
                    >
                      {applyingTo === scheme.id ? 'Applying...' : '📝 Apply Now'}
                    </button>
                  )}
                  <button 
                    className="btn btn-primary" 
                    onClick={() => handleViewDetails(scheme)}
                    style={{ 
                      flex: 1,
                      background: userType === 'farmer' && !expired ? '#6c757d' : undefined 
                    }}
                  >
                    📋 View Details
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default SchemeList;
