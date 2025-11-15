import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { farmersAPI, schemeApplicationsAPI } from '../api';

function FarmerProfile() {
  const { id } = useParams();
  const [farmer, setFarmer] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFarmerDetails();
    fetchApplications();
  }, [id]);

  const fetchFarmerDetails = async () => {
    try {
      setLoading(true);
      const response = await farmersAPI.getOne(id);
      setFarmer(response.data);
    } catch (err) {
      setError('Failed to fetch farmer details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      const response = await schemeApplicationsAPI.getAll();
      const farmerApps = (response.data.results || response.data).filter(
        app => app.farmer === id
      );
      setApplications(farmerApps);
    } catch (err) {
      console.error('Failed to fetch applications:', err);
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

  if (loading) {
    return <div className="container loading">Loading farmer profile...</div>;
  }

  if (error || !farmer) {
    return <div className="container error">{error || 'Farmer not found'}</div>;
  }

  const userType = localStorage.getItem('userType');

  return (
    <div className="container">
      <div className="page-header">
        <h1>Farmer Profile</h1>
        {userType === 'admin' && (
          <Link to={`/admin/farmers/edit/${id}`} className="btn btn-primary">Edit Profile</Link>
        )}
      </div>

      <div className="card detail-section">
        <h2>Personal Information</h2>
        <div className="detail-grid">
          <div className="detail-item">
            <label>First Name</label>
            <div className="value">{farmer.first_name}</div>
          </div>
          <div className="detail-item">
            <label>Last Name</label>
            <div className="value">{farmer.last_name}</div>
          </div>
          <div className="detail-item">
            <label>Phone Number</label>
            <div className="value">{farmer.phone_number}</div>
          </div>
          <div className="detail-item">
            <label>Date Joined</label>
            <div className="value">{new Date(farmer.date_joined).toLocaleDateString()}</div>
          </div>
        </div>
        <div style={{ marginTop: '16px' }}>
          <label>Address</label>
          <div className="value">{farmer.address}</div>
        </div>
      </div>

      <div className="card detail-section">
        <h2>Land Parcels & Crops</h2>
        {farmer.land_parcels?.length === 0 ? (
          <p>No land parcels registered</p>
        ) : (
          farmer.land_parcels?.map((parcel) => (
            <div key={parcel.id} style={{ marginBottom: '24px', padding: '16px', background: '#f9f9f9', borderRadius: '8px' }}>
              <h3 style={{ margin: '0 0 12px 0' }}>📍 {parcel.parcel_id}</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Area</label>
                  <div className="value">{parcel.area_in_hectares} hectares</div>
                </div>
                <div className="detail-item">
                  <label>Soil Type</label>
                  <div className="value">{parcel.soil_type || 'N/A'}</div>
                </div>
                <div className="detail-item">
                  <label>Location (GPS)</label>
                  <div className="value">{parcel.location_gis}</div>
                </div>
              </div>
              
              {parcel.crops?.length > 0 && (
                <div style={{ marginTop: '16px' }}>
                  <h4>Crops:</h4>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Crop Name</th>
                        <th>Sowing Date</th>
                        <th>Harvest Date</th>
                        <th>Yield (tonnes)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {parcel.crops.map((crop) => (
                        <tr key={crop.id}>
                          <td>{crop.crop_name}</td>
                          <td>{new Date(crop.sowing_date).toLocaleDateString()}</td>
                          <td>{crop.harvest_date ? new Date(crop.harvest_date).toLocaleDateString() : 'Not harvested'}</td>
                          <td>{crop.yield_in_tonnes || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="card detail-section">
        <h2>Scheme Applications</h2>
        {applications.length === 0 ? (
          <p>No applications submitted</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Scheme Name</th>
                <th>Application Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>{app.scheme_name}</td>
                  <td>{new Date(app.application_date).toLocaleDateString()}</td>
                  <td>
                    <span className={getStatusBadge(app.status)}>{app.status}</span>
                  </td>
                  <td>
                    {userType === 'admin' && (
                      <Link to={`/admin/applications/${app.id}/edit`} className="btn btn-primary">
                        Edit
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default FarmerProfile;
