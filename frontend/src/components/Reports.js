import React from 'react';

function Reports() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Reports & Analytics</h1>
        <button className="btn btn-primary">📥 Export Report</button>
      </div>

      <div className="card">
        <h2>Available Reports</h2>
        <div className="grid-3" style={{ marginTop: '20px' }}>
          <div className="scheme-card">
            <h3>📊 Farmer Statistics</h3>
            <p>Comprehensive report of all registered farmers, their land holdings, and crop data.</p>
            <button className="btn btn-primary" style={{ marginTop: '12px' }}>
              Generate Report
            </button>
          </div>

          <div className="scheme-card">
            <h3>🌾 Crop Yield Analysis</h3>
            <p>Analyze crop yields across different parcels and seasons.</p>
            <button className="btn btn-primary" style={{ marginTop: '12px' }}>
              Generate Report
            </button>
          </div>

          <div className="scheme-card">
            <h3>📋 Scheme Applications</h3>
            <p>Summary of all scheme applications with approval statistics.</p>
            <button className="btn btn-primary" style={{ marginTop: '12px' }}>
              Generate Report
            </button>
          </div>

          <div className="scheme-card">
            <h3>📈 Monthly Growth</h3>
            <p>Track monthly registration and application trends.</p>
            <button className="btn btn-primary" style={{ marginTop: '12px' }}>
              Generate Report
            </button>
          </div>

          <div className="scheme-card">
            <h3>🏛️ Scheme Performance</h3>
            <p>Evaluate the performance and reach of different schemes.</p>
            <button className="btn btn-primary" style={{ marginTop: '12px' }}>
              Generate Report
            </button>
          </div>

          <div className="scheme-card">
            <h3>📍 Geographic Distribution</h3>
            <p>Map-based analysis of farmer distribution and land parcels.</p>
            <button className="btn btn-primary" style={{ marginTop: '12px' }}>
              Generate Report
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2>Quick Analytics</h2>
        <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', marginTop: '16px' }}>
          <p style={{ color: '#666', textAlign: 'center' }}>
            Analytics dashboard coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}

export default Reports;
