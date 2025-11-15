import React from 'react';

function Settings() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>System Settings</h1>
      </div>

      <div className="card">
        <h2>Application Configuration</h2>
        <div className="form-group">
          <label>Application Name</label>
          <input type="text" className="form-control" defaultValue="Farmtech" />
        </div>
        <div className="form-group">
          <label>Support Email</label>
          <input type="email" className="form-control" defaultValue="support@farmtech.com" />
        </div>
        <button className="btn btn-primary">Save Changes</button>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2>Email Notifications</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <input type="checkbox" id="email-notifications" defaultChecked />
          <label htmlFor="email-notifications" style={{ margin: 0 }}>
            Enable Email Notifications
          </label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <input type="checkbox" id="application-alerts" defaultChecked />
          <label htmlFor="application-alerts" style={{ margin: 0 }}>
            Send alerts for new applications
          </label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <input type="checkbox" id="status-updates" />
          <label htmlFor="status-updates" style={{ margin: 0 }}>
            Send status update notifications to farmers
          </label>
        </div>
        <button className="btn btn-primary">Save Settings</button>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2>Data Backup</h2>
        <p>Last backup: November 3, 2025 at 10:00 AM</p>
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <button className="btn btn-primary">📦 Backup Now</button>
          <button className="btn btn-secondary">⚙️ Configure Auto-Backup</button>
          <button className="btn btn-secondary">📥 Restore from Backup</button>
        </div>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2>Integration Settings</h2>
        <div className="form-group">
          <label>SMS Gateway API Key</label>
          <input type="password" className="form-control" placeholder="Enter API key" />
        </div>
        <div className="form-group">
          <label>Payment Gateway</label>
          <select className="form-control">
            <option>Select Gateway</option>
            <option>Razorpay</option>
            <option>PayU</option>
            <option>Stripe</option>
          </select>
        </div>
        <button className="btn btn-primary">Save Integration Settings</button>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2>Security Settings</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <input type="checkbox" id="two-factor" />
          <label htmlFor="two-factor" style={{ margin: 0 }}>
            Enable Two-Factor Authentication
          </label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <input type="checkbox" id="session-timeout" defaultChecked />
          <label htmlFor="session-timeout" style={{ margin: 0 }}>
            Auto logout after 30 minutes of inactivity
          </label>
        </div>
        <button className="btn btn-primary">Update Security Settings</button>
      </div>
    </div>
  );
}

export default Settings;
