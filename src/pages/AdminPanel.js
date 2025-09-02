import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const mockDonors = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', bloodGroup: 'O+', donations: 5, status: 'active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', bloodGroup: 'A-', donations: 2, status: 'blocked' },
  { id: 3, name: 'Carol Davis', email: 'carol@example.com', bloodGroup: 'B+', donations: 3, status: 'active' },
  { id: 4, name: 'David Wilson', email: 'david@example.com', bloodGroup: 'AB+', donations: 1, status: 'active' },
];

const mockRecipients = [
  { id: 1, name: 'Charlie Brown', email: 'charlie@example.com', bloodGroup: 'B+', requests: 3, status: 'active' },
  { id: 2, name: 'Diana Prince', email: 'diana@example.com', bloodGroup: 'AB-', requests: 1, status: 'active' },
  { id: 3, name: 'Eve Adams', email: 'eve@example.com', bloodGroup: 'O-', requests: 2, status: 'active' },
  { id: 4, name: 'Frank Miller', email: 'frank@example.com', bloodGroup: 'A+', requests: 4, status: 'blocked' },
];

const AdminPanel = ({ user, onLogout }) => {
  const [donors, setDonors] = useState(mockDonors);
  const [recipients, setRecipients] = useState(mockRecipients);
  const [selectedTab, setSelectedTab] = useState('donors');
  const [bloodStock, setBloodStock] = useState({
    'A+': 10, 'A-': 5, 'B+': 8, 'B-': 4, 'AB+': 6, 'AB-': 2, 'O+': 12, 'O-': 3
  });
  const [stockInput, setStockInput] = useState({ group: 'A+', units: '' });
  const navigate = useNavigate();

  const handleStatusChange = (type, id, newStatus) => {
    if (type === 'donor') {
      setDonors(donors.map(d => d.id === id ? { ...d, status: newStatus } : d));
    } else {
      setRecipients(recipients.map(r => r.id === id ? { ...r, status: newStatus } : r));
    }
  };

  const handleStockChange = (e) => {
    const { name, value } = e.target;
    setStockInput(prev => ({ ...prev, [name]: value }));
  };

  const handleStockSubmit = (e) => {
    e.preventDefault();
    if (!stockInput.group || !stockInput.units || isNaN(stockInput.units)) return;
    setBloodStock(prev => ({ ...prev, [stockInput.group]: Number(stockInput.units) }));
    setStockInput({ group: stockInput.group, units: '' });
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/');
  };

  // Dummy stats for reports
  const totalDonors = donors.length;
  const totalRecipients = recipients.length;
  const totalRequests = recipients.reduce((sum, r) => sum + (r.requests || 0), 0);
  const totalStock = Object.values(bloodStock).reduce((sum, n) => sum + n, 0);
  const activeDonors = donors.filter(d => d.status === 'active').length;
  const activeRecipients = recipients.filter(r => r.status === 'active').length;

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>🩸 Admin Dashboard</h1>
        <p>Welcome back, {user?.name || user?.fullName || 'Admin'}! Manage your blood donation system efficiently.</p>
        <button className="btn btn-secondary" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>
      
      <div className="admin-sections">
        <div className="admin-section">
          <h2>📊 Blood Stock Management</h2>
          <form className="stock-form" onSubmit={handleStockSubmit}>
            <select name="group" value={stockInput.group} onChange={handleStockChange} className="form-control">
              {Object.keys(bloodStock).map(bg => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
            <input
              type="number"
              name="units"
              value={stockInput.units}
              onChange={handleStockChange}
              className="form-control"
              placeholder="Units"
              min="0"
            />
            <button type="submit" className="btn btn-primary">Update Stock</button>
          </form>
          <div className="stock-list">
            {Object.entries(bloodStock).map(([group, units]) => (
              <div key={group} className="stock-item">
                <strong>{group}</strong>
                <div>{units} units</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="admin-section">
          <h2>📈 System Reports</h2>
          <ul>
            <li>
              <strong>👥 Total Donors:</strong>
              <span>{totalDonors}</span>
            </li>
            <li>
              <strong>🏥 Total Recipients:</strong>
              <span>{totalRecipients}</span>
            </li>
            <li>
              <strong>✅ Active Donors:</strong>
              <span>{activeDonors}</span>
            </li>
            <li>
              <strong>✅ Active Recipients:</strong>
              <span>{activeRecipients}</span>
            </li>
            <li>
              <strong>🩸 Total Requests:</strong>
              <span>{totalRequests}</span>
            </li>
            <li>
              <strong>📦 Total Stock Units:</strong>
              <span>{totalStock}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="admin-tabs">
        <button 
          className={selectedTab === 'donors' ? 'active' : ''} 
          onClick={() => setSelectedTab('donors')}
        >
          🩸 Donors ({totalDonors})
        </button>
        <button 
          className={selectedTab === 'recipients' ? 'active' : ''} 
          onClick={() => setSelectedTab('recipients')}
        >
          🏥 Recipients ({totalRecipients})
        </button>
      </div>
      
      <div className="admin-content">
        {selectedTab === 'donors' && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>👤 Name</th>
                <th>📧 Email</th>
                <th>🩸 Blood Group</th>
                <th>💉 Donations</th>
                <th>📊 Status</th>
                <th>⚙️ Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors.map(donor => (
                <tr key={donor.id}>
                  <td>{donor.name}</td>
                  <td>{donor.email}</td>
                  <td>
                    <span className="blood-group-badge">{donor.bloodGroup}</span>
                  </td>
                  <td>{donor.donations}</td>
                  <td>
                    <span className={`status-badge ${donor.status}`}>
                      {donor.status === 'active' ? '✅ Active' : '❌ Blocked'}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => handleStatusChange('donor', donor.id, donor.status === 'active' ? 'blocked' : 'active')}
                      className={donor.status === 'active' ? 'btn-block' : 'btn-unblock'}
                    >
                      {donor.status === 'active' ? '🚫 Block' : '✅ Unblock'}
                    </button>
                    <button 
                      onClick={() => setDonors(donors.filter(d => d.id !== donor.id))}
                      className="btn-remove"
                    >
                      🗑️ Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        
        {selectedTab === 'recipients' && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>👤 Name</th>
                <th>📧 Email</th>
                <th>🩸 Blood Group</th>
                <th>🏥 Requests</th>
                <th>📊 Status</th>
                <th>⚙️ Actions</th>
              </tr>
            </thead>
            <tbody>
              {recipients.map(recipient => (
                <tr key={recipient.id}>
                  <td>{recipient.name}</td>
                  <td>{recipient.email}</td>
                  <td>
                    <span className="blood-group-badge">{recipient.bloodGroup}</span>
                  </td>
                  <td>{recipient.requests}</td>
                  <td>
                    <span className={`status-badge ${recipient.status}`}>
                      {recipient.status === 'active' ? '✅ Active' : '❌ Blocked'}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => handleStatusChange('recipient', recipient.id, recipient.status === 'active' ? 'blocked' : 'active')}
                      className={recipient.status === 'active' ? 'btn-block' : 'btn-unblock'}
                    >
                      {recipient.status === 'active' ? '🚫 Block' : '✅ Unblock'}
                    </button>
                    <button 
                      onClick={() => setRecipients(recipients.filter(r => r.id !== recipient.id))}
                      className="btn-remove"
                    >
                      🗑️ Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminPanel; 