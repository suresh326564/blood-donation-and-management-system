import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RecentDonations.css';

const RecentDonations = ({ user }) => {
  const navigate = useNavigate();
  const [donationHistory, setDonationHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulate loading data
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock donation history
      setDonationHistory([
        {
          id: 1,
          date: '2024-01-15',
          bloodGroup: 'O+',
          units: 1,
          location: 'City Hospital',
          status: 'completed',
          type: 'Whole Blood',
          impact: 'Emergency surgery patient',
          certificate: 'CERT-2024-001'
        },
        {
          id: 2,
          date: '2023-12-20',
          bloodGroup: 'O+',
          units: 1,
          location: 'Red Cross Center',
          status: 'completed',
          type: 'Whole Blood',
          impact: 'Cancer treatment patient',
          certificate: 'CERT-2023-045'
        },
        {
          id: 3,
          date: '2023-11-10',
          bloodGroup: 'O+',
          units: 1,
          location: 'Community Blood Bank',
          status: 'completed',
          type: 'Platelets',
          impact: 'Trauma patient',
          certificate: 'CERT-2023-032'
        },
        {
          id: 4,
          date: '2023-10-05',
          bloodGroup: 'O+',
          units: 1,
          location: 'City Hospital',
          status: 'completed',
          type: 'Whole Blood',
          impact: 'Childbirth emergency',
          certificate: 'CERT-2023-028'
        },
        {
          id: 5,
          date: '2023-09-15',
          bloodGroup: 'O+',
          units: 1,
          location: 'Red Cross Center',
          status: 'completed',
          type: 'Whole Blood',
          impact: 'Surgery patient',
          certificate: 'CERT-2023-015'
        }
      ]);
      
      setIsLoading(false);
    };

    loadData();
  }, []);

  const filteredDonations = donationHistory.filter(donation => {
    if (filter === 'all') return true;
    if (filter === 'whole-blood') return donation.type === 'Whole Blood';
    if (filter === 'platelets') return donation.type === 'Platelets';
    return true;
  });

  const getTotalStats = () => {
    const totalDonations = donationHistory.length;
    const totalUnits = donationHistory.reduce((sum, donation) => sum + donation.units, 0);
    const livesSaved = totalUnits * 3;
    const wholeBloodCount = donationHistory.filter(d => d.type === 'Whole Blood').length;
    const plateletsCount = donationHistory.filter(d => d.type === 'Platelets').length;

    return {
      totalDonations,
      totalUnits,
      livesSaved,
      wholeBloodCount,
      plateletsCount
    };
  };

  const stats = getTotalStats();

  const handleDownloadCertificate = (certificateId) => {
    // In a real app, this would download the certificate
    alert(`Downloading certificate: ${certificateId}`);
  };

  if (isLoading) {
    return (
      <div className="recent-loading">
        <div className="spinner"></div>
        <p>Loading donation history...</p>
      </div>
    );
  }

  return (
    <div className="recent-donations-page">
      <div className="container">
        <div className="page-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/user-home')}
          >
            ← Back to Home
          </button>
          <h1>Recent Donations</h1>
        </div>

        <div className="recent-content">
          {/* Stats Summary */}
          <div className="stats-summary">
            <div className="stat-item">
              <div className="stat-number">{stats.totalDonations}</div>
              <div className="stat-label">Total Donations</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.totalUnits}</div>
              <div className="stat-label">Units Donated</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.livesSaved}</div>
              <div className="stat-label">Lives Saved</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.wholeBloodCount}</div>
              <div className="stat-label">Whole Blood</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.plateletsCount}</div>
              <div className="stat-label">Platelets</div>
            </div>
          </div>

          {/* Filter Controls */}
          <div className="filter-controls">
            <h3>Filter by Type</h3>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Donations
              </button>
              <button 
                className={`filter-btn ${filter === 'whole-blood' ? 'active' : ''}`}
                onClick={() => setFilter('whole-blood')}
              >
                Whole Blood
              </button>
              <button 
                className={`filter-btn ${filter === 'platelets' ? 'active' : ''}`}
                onClick={() => setFilter('platelets')}
              >
                Platelets
              </button>
            </div>
          </div>

          {/* Donations List */}
          <div className="donations-list">
            {filteredDonations.length > 0 ? (
              filteredDonations.map(donation => (
                <div key={donation.id} className="donation-card">
                  <div className="donation-header">
                    <div className="donation-date">
                      <div className="date">
                        {new Date(donation.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </div>
                      <div className="time-ago">
                        {Math.floor((new Date() - new Date(donation.date)) / (1000 * 60 * 60 * 24))} days ago
                      </div>
                    </div>
                    <div className="donation-type">
                      <span className="type-badge">{donation.type}</span>
                    </div>
                  </div>

                  <div className="donation-details">
                    <div className="detail-grid">
                      <div className="detail-item">
                        <label>Location:</label>
                        <span>{donation.location}</span>
                      </div>
                      <div className="detail-item">
                        <label>Blood Group:</label>
                        <span>{donation.bloodGroup}</span>
                      </div>
                      <div className="detail-item">
                        <label>Units:</label>
                        <span>{donation.units}</span>
                      </div>
                      <div className="detail-item">
                        <label>Impact:</label>
                        <span>{donation.impact}</span>
                      </div>
                    </div>
                  </div>

                  <div className="donation-footer">
                    <div className="certificate-info">
                      <span className="certificate-label">Certificate:</span>
                      <span className="certificate-id">{donation.certificate}</span>
                    </div>
                    <div className="donation-actions">
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleDownloadCertificate(donation.certificate)}
                      >
                        Download Certificate
                      </button>
                      <button 
                        className="btn btn-primary btn-sm"
                        onClick={() => navigate('/donation-details', { state: { donation } })}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-donations">
                <div className="no-donations-icon">📋</div>
                <h3>No donations found</h3>
                <p>No donations match the selected filter criteria.</p>
              </div>
            )}
          </div>

          {/* Donation Timeline */}
          <div className="timeline-section">
            <h3>Your Donation Journey</h3>
            <div className="timeline">
              {donationHistory.slice(0, 5).map((donation, index) => (
                <div key={donation.id} className="timeline-item">
                  <div className="timeline-marker">
                    <div className="marker-dot"></div>
                    {index < Math.min(5, donationHistory.length) - 1 && <div className="marker-line"></div>}
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-date">
                      {new Date(donation.date).toLocaleDateString()}
                    </div>
                    <div className="timeline-info">
                      <h4>{donation.type} Donation</h4>
                      <p>{donation.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/schedule-donation')}
            >
              Schedule Next Donation
            </button>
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

export default RecentDonations; 