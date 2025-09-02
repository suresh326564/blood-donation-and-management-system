import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './UpcomingDonations.css';

const UpcomingDonations = ({ user }) => {
  const navigate = useNavigate();
  const [upcomingDonations, setUpcomingDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock upcoming donations
      setUpcomingDonations([
        {
          id: 1,
          date: '2024-02-20',
          time: '10:00 AM',
          location: 'City Hospital',
          address: '123 Main St, City, State 12345',
          type: 'Regular Donation',
          bloodGroup: 'O+',
          status: 'confirmed',
          notes: 'Please bring ID and arrive 15 minutes early'
        },
        {
          id: 2,
          date: '2024-03-15',
          time: '02:00 PM',
          location: 'Red Cross Center',
          address: '456 Oak Ave, City, State 12345',
          type: 'Platelet Donation',
          bloodGroup: 'O+',
          status: 'pending',
          notes: 'Platelet donation takes about 2-3 hours'
        }
      ]);
      
      setIsLoading(false);
    };

    loadData();
  }, []);

  const handleReschedule = (donationId) => {
    // In a real app, this would open a reschedule modal
    alert('Reschedule functionality would be implemented here');
  };

  const handleCancel = (donationId) => {
    if (window.confirm('Are you sure you want to cancel this donation?')) {
      setUpcomingDonations(prev => prev.filter(d => d.id !== donationId));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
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
      case 'confirmed':
        return 'Confirmed';
      case 'pending':
        return 'Pending Confirmation';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  if (isLoading) {
    return (
      <div className="upcoming-loading">
        <div className="spinner"></div>
        <p>Loading upcoming donations...</p>
      </div>
    );
  }

  return (
    <div className="upcoming-donations-page">
      <div className="container">
        <div className="page-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/user-home')}
          >
            ← Back to Home
          </button>
          <h1>Upcoming Donations</h1>
        </div>

        <div className="upcoming-content">
          {/* Summary Card */}
          <div className="summary-card">
            <div className="summary-icon">📅</div>
            <div className="summary-content">
              <h2>You have {upcomingDonations.length} upcoming donation(s)</h2>
              <p>Stay prepared and keep track of your scheduled donations</p>
            </div>
          </div>

          {/* Donations List */}
          <div className="donations-list">
            {upcomingDonations.length > 0 ? (
              upcomingDonations.map(donation => (
                <div key={donation.id} className="donation-card">
                  <div className="donation-header">
                    <div className="donation-date-time">
                      <div className="date">
                        {new Date(donation.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="time">{donation.time}</div>
                    </div>
                    <div className="donation-status">
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(donation.status) }}
                      >
                        {getStatusText(donation.status)}
                      </span>
                    </div>
                  </div>

                  <div className="donation-details">
                    <div className="detail-row">
                      <div className="detail-item">
                        <label>Location:</label>
                        <span>{donation.location}</span>
                      </div>
                      <div className="detail-item">
                        <label>Type:</label>
                        <span>{donation.type}</span>
                      </div>
                    </div>
                    
                    <div className="detail-row">
                      <div className="detail-item">
                        <label>Address:</label>
                        <span>{donation.address}</span>
                      </div>
                      <div className="detail-item">
                        <label>Blood Group:</label>
                        <span>{donation.bloodGroup}</span>
                      </div>
                    </div>

                    {donation.notes && (
                      <div className="donation-notes">
                        <label>Notes:</label>
                        <p>{donation.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="donation-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => navigate('/donation-details', { state: { donation } })}
                    >
                      View Details
                    </button>
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleReschedule(donation.id)}
                    >
                      Reschedule
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleCancel(donation.id)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-donations">
                <div className="no-donations-icon">📅</div>
                <h3>No upcoming donations</h3>
                <p>You don't have any scheduled donations at the moment.</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/schedule-donation')}
                >
                  Schedule a Donation
                </button>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="actions-grid">
              <button 
                className="action-card"
                onClick={() => navigate('/schedule-donation')}
              >
                <div className="action-icon">➕</div>
                <h4>Schedule New Donation</h4>
                <p>Book your next blood donation appointment</p>
              </button>
              
              <button 
                className="action-card"
                onClick={() => navigate('/eligibility')}
              >
                <div className="action-icon">✅</div>
                <h4>Check Eligibility</h4>
                <p>Verify if you're eligible to donate</p>
              </button>
              
              <button 
                className="action-card"
                onClick={() => navigate('/donation-centers')}
              >
                <div className="action-icon">🏥</div>
                <h4>Find Centers</h4>
                <p>Locate nearby donation centers</p>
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

export default UpcomingDonations; 