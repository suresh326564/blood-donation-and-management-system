import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import './History.css';

const History = ({ user }) => {
  const navigate = useNavigate();
  const [currentRole, setCurrentRole] = useState(user?.role || 'donor');
  const [filter, setFilter] = useState('all');
  const [alert, setAlert] = useState({ show: false, message: '', type: 'info' });

  // Mock donation history data
  const donationHistory = [
    {
      id: 1,
      date: '2024-01-15',
      bloodGroup: 'O+',
      location: 'City Blood Bank',
      status: 'completed',
      impact: 'Saved 3 lives',
      notes: 'Regular donation, feeling great!'
    },
    {
      id: 2,
      date: '2023-12-20',
      bloodGroup: 'O+',
      location: 'Community Center',
      status: 'completed',
      impact: 'Saved 3 lives',
      notes: 'Emergency donation request'
    },
    {
      id: 3,
      date: '2023-11-10',
      bloodGroup: 'O+',
      location: 'Hospital Blood Bank',
      status: 'completed',
      impact: 'Saved 3 lives',
      notes: 'Scheduled donation'
    },
    {
      id: 4,
      date: '2024-02-20',
      bloodGroup: 'O+',
      location: 'City Blood Bank',
      status: 'scheduled',
      impact: 'Expected to save 3 lives',
      notes: 'Next scheduled donation'
    }
  ];

  // Mock request history data
  const requestHistory = [
    {
      id: 1,
      date: '2024-01-20',
      bloodGroup: 'A+',
      units: 2,
      location: 'City Hospital',
      status: 'approved',
      donor: 'John Smith',
      notes: 'Emergency surgery requirement'
    },
    {
      id: 2,
      date: '2024-01-10',
      bloodGroup: 'A+',
      units: 1,
      location: 'Community Clinic',
      status: 'pending',
      donor: null,
      notes: 'Regular transfusion needed'
    },
    {
      id: 3,
      date: '2023-12-15',
      bloodGroup: 'A+',
      units: 3,
      location: 'Regional Medical Center',
      status: 'completed',
      donor: 'Sarah Johnson',
      notes: 'Major surgery completed successfully'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#28a745';
      case 'scheduled':
        return '#17a2b8';
      case 'pending':
        return '#ffc107';
      case 'approved':
        return '#28a745';
      case 'rejected':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'scheduled':
        return '📅';
      case 'pending':
        return '⏳';
      case 'approved':
        return '✅';
      case 'rejected':
        return '❌';
      default:
        return 'ℹ️';
    }
  };

  const getFilteredHistory = () => {
    const history = currentRole === 'donor' ? donationHistory : requestHistory;
    
    if (filter === 'all') return history;
    return history.filter(item => item.status === filter);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const handleRoleToggle = () => {
    const newRole = currentRole === 'donor' ? 'recipient' : 'donor';
    setCurrentRole(newRole);
    setFilter('all');
    setAlert({
      show: true,
      message: `Switched to ${newRole} history view`,
      type: 'success'
    });
  };

  const closeAlert = () => {
    setAlert({ show: false, message: '', type: 'info' });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getTotalImpact = () => {
    const history = currentRole === 'donor' ? donationHistory : requestHistory;
    const completed = history.filter(item => item.status === 'completed');
    
    if (currentRole === 'donor') {
      return completed.length * 3; // Each donation saves 3 lives
    } else {
      return completed.reduce((total, item) => total + item.units, 0);
    }
  };

  return (
    <div className="history-page">
      <div className="container">
        <div className="page-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/user-home')}
          >
            ← Back to Home
          </button>
          <h1>History</h1>
        </div>

        <div className="history-content">
          {/* Alert */}
          <Alert 
            message={alert.message}
            type={alert.type}
            show={alert.show}
            onClose={closeAlert}
          />

          {/* Role Toggle */}
          <div className="role-toggle-section">
            <div className="role-toggle">
              <button 
                className={`role-btn ${currentRole === 'donor' ? 'active' : ''}`}
                onClick={handleRoleToggle}
              >
                Donor History
              </button>
              <button 
                className={`role-btn ${currentRole === 'recipient' ? 'active' : ''}`}
                onClick={handleRoleToggle}
              >
                Recipient History
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="stats-section">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <h3>Total {currentRole === 'donor' ? 'Donations' : 'Requests'}</h3>
                  <p className="stat-number">{getFilteredHistory().length}</p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <h3>Completed</h3>
                  <p className="stat-number">
                    {getFilteredHistory().filter(item => item.status === 'completed').length}
                  </p>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-content">
                  <h3>Total Impact</h3>
                  <p className="stat-number">
                    {currentRole === 'donor' ? `${getTotalImpact()} lives saved` : `${getTotalImpact()} units received`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="filter-section">
            <div className="filter-tabs">
              <button 
                className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                onClick={() => handleFilterChange('all')}
              >
                All
              </button>
              <button 
                className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => handleFilterChange('completed')}
              >
                Completed
              </button>
              <button 
                className={`filter-tab ${filter === 'scheduled' ? 'active' : ''}`}
                onClick={() => handleFilterChange('scheduled')}
              >
                Scheduled
              </button>
              <button 
                className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
                onClick={() => handleFilterChange('pending')}
              >
                Pending
              </button>
            </div>
          </div>

          {/* History List */}
          <div className="history-list">
            {getFilteredHistory().length > 0 ? (
              getFilteredHistory().map(item => (
                <div key={item.id} className="history-card">
                  <div className="history-header">
                    <div className="history-status">
                      <span 
                        className="status-icon"
                        style={{ color: getStatusColor(item.status) }}
                      >
                        {getStatusIcon(item.status)}
                      </span>
                      <span 
                        className="status-text"
                        style={{ color: getStatusColor(item.status) }}
                      >
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </span>
                    </div>
                    <div className="history-date">
                      {formatDate(item.date)}
                    </div>
                  </div>
                  
                  <div className="history-content">
                    <div className="history-details">
                      <div className="detail-row">
                        <span className="detail-label">Blood Group:</span>
                        <span className="detail-value blood-group">{item.bloodGroup}</span>
                      </div>
                      
                      <div className="detail-row">
                        <span className="detail-label">Location:</span>
                        <span className="detail-value">{item.location}</span>
                      </div>
                      
                      {currentRole === 'recipient' && (
                        <div className="detail-row">
                          <span className="detail-label">Units:</span>
                          <span className="detail-value">{item.units}</span>
                        </div>
                      )}
                      
                      <div className="detail-row">
                        <span className="detail-label">Impact:</span>
                        <span className="detail-value impact">{item.impact}</span>
                      </div>
                      
                      {currentRole === 'recipient' && item.donor && (
                        <div className="detail-row">
                          <span className="detail-label">Donor:</span>
                          <span className="detail-value">{item.donor}</span>
                        </div>
                      )}
                    </div>
                    
                    {item.notes && (
                      <div className="history-notes">
                        <span className="notes-label">Notes:</span>
                        <p className="notes-text">{item.notes}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="history-actions">
                    <button className="btn btn-secondary btn-sm">
                      View Details
                    </button>
                    {item.status === 'scheduled' && (
                      <button className="btn btn-primary btn-sm">
                        Reschedule
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="no-history">
                <div className="no-history-icon">📋</div>
                <h3>No history found</h3>
                <p>No {currentRole === 'donor' ? 'donations' : 'requests'} match your current filter.</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              className="btn btn-secondary"
              onClick={() => navigate('/user-home')}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History; 