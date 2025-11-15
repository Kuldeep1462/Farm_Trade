import React, { useState, useEffect } from 'react';
import { landParcelsAPI } from '../api';

function LandManagement() {
  const [landParcels, setLandParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLandParcels();
  }, []);

  const fetchLandParcels = async () => {
    try {
      setLoading(true);
      const response = await landParcelsAPI.getAll();
      setLandParcels(response.data.results || response.data);
    } catch (err) {
      setError('Failed to fetch land parcels');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container loading">Loading land parcels...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Land Management</h1>
        <button className="btn btn-primary">+ Add Land Parcel</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Land Parcels</h3>
          <div className="value">{landParcels.length}</div>
        </div>
        <div className="stat-card">
          <h3>Total Area</h3>
          <div className="value">
            {landParcels.reduce((sum, p) => sum + parseFloat(p.area_in_hectares || 0), 0).toFixed(2)} ha
          </div>
        </div>
        <div className="stat-card">
          <h3>Active Crops</h3>
          <div className="value">
            {landParcels.reduce((sum, p) => sum + (p.crops?.length || 0), 0)}
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Land Parcels</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Parcel ID</th>
              <th>Farmer</th>
              <th>Area (hectares)</th>
              <th>Soil Type</th>
              <th>Location (GPS)</th>
              <th>Crops</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {landParcels.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>
                  No land parcels found
                </td>
              </tr>
            ) : (
              landParcels.map((parcel) => (
                <tr key={parcel.id}>
                  <td>{parcel.parcel_id}</td>
                  <td>Farmer #{parcel.farmer}</td>
                  <td>{parcel.area_in_hectares}</td>
                  <td>{parcel.soil_type || 'N/A'}</td>
                  <td>{parcel.location_gis}</td>
                  <td>{parcel.crops?.length || 0}</td>
                  <td>
                    <button className="btn btn-primary">View Details</button>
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

export default LandManagement;
