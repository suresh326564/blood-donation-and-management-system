import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RequestStatus.css';

const RequestStatus = ({ user }) => {
  const navigate = useNavigate();
  const [requestHistory, setRequestHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock request history
      setRequestHistory([
        {
          id: 1,
          date: '2024-01-10',
          bloodGroup: 'A+',
          units: 2,
          hospital: 'City Hospital',
          status: 'fulfilled',
          priority: 'high',
          reason: 'Surgery scheduled'
        },
        {
          id: 2,
          date: '2023-12-05',
          bloodGroup: 'A+',
          units: 1,
          hospital: 'Red Cross Center',
          status: 'fulfilled',
          priority: 'medium',
          reason: 'Regular transfusion'
        },
        {
          id: 3,
          date: '2023-11-01',
          bloodGroup: 'A+',
          units: 3,
          hospital: 'Community Blood Bank',
          status: 'fulfilled',
          priority: 'high',
          reason: 'Emergency treatment'
        }
      ]);
      
      setIsLoading(false);
    };

    loadData();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'fulfilled':
        return '#28a745';
      case 'pending':
        return '#ffc107';
      case 'cancelled':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'fulfilled':
        return 'Fulfilled';
      case 'pending':
        return 'Pending';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#dc3545';
      case 'medium':
        return '#ffc107';
      case 'low':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  if (isLoading) {
    return (
      <div className="request-status-loading">
        <div className="spinner"></div>
        <p>Loading request status...</p>
      </div>
    );
  }

  return (
    <div className="request-status-page">
      <div className="container">
        <div className="page-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/user-home')}
          >
            ← Back to Home
          </button>
          <h1>Request Status</h1>
        </div>

        <div className="request-content">
          {/* Summary Card */}
          <div className="summary-card">
            <div className="summary-icon">🏥</div>
            <div className="summary-content">
              <h2>Your Blood Request Status</h2>
              <p>Track your blood requests and their current status</p>
            </div>
          </div>

          {/* Current Status */}
          <div className="current-status-card">
            <h3>Current Status</h3>
            <div className="status-overview">
              <div className="status-item">
                <div className="status-icon">✅</div>
                <div className="status-info">
                  <h4>All Requests Fulfilled</h4>
                  <p>Your recent blood requests have been successfully fulfilled</p>
                </div>
              </div>
            </div>
          </div>

          {/* Request History */}
          <div className="history-card">
            <h3>Request History</h3>
            <div className="requests-list">
              {requestHistory.map(request => (
                <div key={request.id} className="request-card">
                  <div className="request-header">
                    <div className="request-date">
                      <div className="date">
                        {new Date(request.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="time-ago">
                        {Math.floor((new Date() - new Date(request.date)) / (1000 * 60 * 60 * 24))} days ago
                      </div>
                    </div>
                    <div className="request-status">
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(request.status) }}
                      >
                        {getStatusText(request.status)}
                      </span>
                      <span 
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(request.priority) }}
                      >
                        {request.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="request-details">
                    <div className="detail-grid">
                      <div className="detail-item">
                        <label>Hospital:</label>
                        <span>{request.hospital}</span>
                      </div>
                      <div className="detail-item">
                        <label>Blood Group:</label>
                        <span>{request.bloodGroup}</span>
                      </div>
                      <div className="detail-item">
                        <label>Units:</label>
                        <span>{request.units}</span>
                      </div>
                      <div className="detail-item">
                        <label>Reason:</label>
                        <span>{request.reason}</span>
                      </div>
                    </div>
                  </div>

                  <div className="request-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => navigate('/request-details', { state: { request } })}
                    >
                      View Details
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => navigate('/request-blood')}
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <button 
                className="action-card"
                onClick={() => navigate('/request-blood')}
              >
                <div className="action-icon">➕</div>
                <h4>New Blood Request</h4>
                <p>Submit a new blood request</p>
              </button>
              
              <button 
                className="action-card"
                onClick={() => navigate('/hospitals')}
              >
                <div className="action-icon">🏥</div>
                <h4>Find Hospitals</h4>
                <p>Locate nearby hospitals</p>
              </button>
              
              <button 
                className="action-card"
                onClick={() => navigate('/contact-support')}
              >
                <div className="action-icon">📞</div>
                <h4>Contact Support</h4>
                <p>Get help with your requests</p>
              </button>
            </div>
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

export default RequestStatus; 