import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { farmersAPI } from '../api';

function FarmerList() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      setLoading(true);
      const response = await farmersAPI.getAll();
      setFarmers(response.data.results || response.data);
    } catch (err) {
      setError('Failed to fetch farmers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredFarmers = farmers.filter(farmer =>
    `${farmer.first_name} ${farmer.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    farmer.phone_number.includes(searchTerm)
  );

  if (loading) {
    return <div className="container loading">Loading farmers...</div>;
  }

  if (error) {
    return <div className="container error">{error}</div>;
  }

  const userType = localStorage.getItem('userType');

  return (
    <div className="container">
      <div className="page-header">
        <h1>Registered Farmers</h1>
        {userType === 'admin' && (
          <Link to="/admin/farmers/new" className="btn btn-primary">+ Add New Farmer</Link>
        )}
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search by name or phone number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control"
        />
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Farmer ID</th>
              <th>Name</th>
              <th>Phone Number</th>
              <th>Land Parcels</th>
              <th>Applications</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredFarmers.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center' }}>No farmers found</td>
              </tr>
            ) : (
              filteredFarmers.map((farmer) => (
                <tr key={farmer.farmer_id}>
                  <td>{farmer.farmer_id.substring(0, 8)}...</td>
                  <td>{farmer.first_name} {farmer.last_name}</td>
                  <td>{farmer.phone_number}</td>
                  <td>{farmer.land_parcels?.length || 0}</td>
                  <td>
                    {farmer.land_parcels?.reduce((total, parcel) => 
                      total + (parcel.crops?.length || 0), 0) || 0}
                  </td>
                  <td>
                    <Link to={`/farmers/${farmer.farmer_id}`} className="btn btn-primary">
                      View/Edit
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

export default FarmerList;
