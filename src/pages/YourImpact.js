import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './YourImpact.css';

const YourImpact = ({ user }) => {
  const navigate = useNavigate();
  const [donationHistory, setDonationHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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
          impact: 'Emergency surgery patient'
        },
        {
          id: 2,
          date: '2023-12-20',
          bloodGroup: 'O+',
          units: 1,
          location: 'Red Cross Center',
          status: 'completed',
          impact: 'Cancer treatment patient'
        },
        {
          id: 3,
          date: '2023-11-10',
          bloodGroup: 'O+',
          units: 1,
          location: 'Community Blood Bank',
          status: 'completed',
          impact: 'Trauma patient'
        },
        {
          id: 4,
          date: '2023-10-05',
          bloodGroup: 'O+',
          units: 1,
          location: 'City Hospital',
          status: 'completed',
          impact: 'Childbirth emergency'
        }
      ]);
      
      setIsLoading(false);
    };

    loadData();
  }, []);

  const calculateStats = () => {
    const totalDonations = donationHistory.length;
    const totalUnits = donationHistory.reduce((sum, donation) => sum + donation.units, 0);
    const livesSaved = totalUnits * 3; // Each unit can save up to 3 lives
    const firstDonation = donationHistory[donationHistory.length - 1];
    const lastDonation = donationHistory[0];
    
    let donorSince = 'N/A';
    if (firstDonation) {
      donorSince = new Date(firstDonation.date).toLocaleDateString();
    }

    return {
      totalDonations,
      totalUnits,
      livesSaved,
      donorSince,
      lastDonation: lastDonation ? new Date(lastDonation.date).toLocaleDateString() : 'N/A'
    };
  };

  const stats = calculateStats();

  if (isLoading) {
    return (
      <div className="impact-loading">
        <div className="spinner"></div>
        <p>Loading your impact data...</p>
      </div>
    );
  }

  return (
    <div className="your-impact-page">
      <div className="container">
        <div className="page-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/user-home')}
          >
            ← Back to Home
          </button>
          <h1>Your Impact</h1>
        </div>

        <div className="impact-content">
          {/* Hero Section */}
          <div className="hero-section">
            <div className="hero-content">
              <div className="hero-icon">🩸</div>
              <h2>Thank you for being a lifesaver!</h2>
              <p>Your blood donations have made a real difference in people's lives.</p>
            </div>
          </div>

          {/* Impact Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-number">{stats.totalDonations}</div>
              <div className="stat-label">Total Donations</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">💉</div>
              <div className="stat-number">{stats.totalUnits}</div>
              <div className="stat-label">Units Donated</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">❤️</div>
              <div className="stat-number">{stats.livesSaved}</div>
              <div className="stat-label">Lives Potentially Saved</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">🏥</div>
              <div className="stat-number">{user?.bloodGroup}</div>
              <div className="stat-label">Blood Group</div>
            </div>
          </div>

          {/* Donation Timeline */}
          <div className="timeline-card">
            <h3>Your Donation Journey</h3>
            <div className="timeline">
              {donationHistory.map((donation, index) => (
                <div key={donation.id} className="timeline-item">
                  <div className="timeline-marker">
                    <div className="marker-dot"></div>
                    {index < donationHistory.length - 1 && <div className="marker-line"></div>}
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Donation #{donationHistory.length - index}</h4>
                      <span className="timeline-date">
                        {new Date(donation.date).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="timeline-details">
                      <p><strong>Location:</strong> {donation.location}</p>
                      <p><strong>Blood Group:</strong> {donation.bloodGroup}</p>
                      <p><strong>Units:</strong> {donation.units}</p>
                      <p><strong>Impact:</strong> {donation.impact}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Impact Stories */}
          <div className="stories-card">
            <h3>Your Impact Stories</h3>
            <div className="stories-grid">
              <div className="story-item">
                <div className="story-icon">👶</div>
                <h4>Emergency Surgery</h4>
                <p>Your O+ blood helped save a newborn baby during emergency surgery. The family is forever grateful.</p>
              </div>
              
              <div className="story-item">
                <div className="story-icon">🩺</div>
                <h4>Cancer Treatment</h4>
                <p>Your donation supported a cancer patient's chemotherapy treatment, giving them hope for recovery.</p>
              </div>
              
              <div className="story-item">
                <div className="story-icon">🚑</div>
                <h4>Trauma Care</h4>
                <p>Your blood was used in emergency trauma care, helping stabilize a car accident victim.</p>
              </div>
            </div>
          </div>

          {/* Donor Info */}
          <div className="donor-info-card">
            <h3>Your Donor Information</h3>
            <div className="donor-info-grid">
              <div className="info-item">
                <label>Donor Since:</label>
                <span>{stats.donorSince}</span>
              </div>
              <div className="info-item">
                <label>Last Donation:</label>
                <span>{stats.lastDonation}</span>
              </div>
              <div className="info-item">
                <label>Blood Group:</label>
                <span>{user?.bloodGroup}</span>
              </div>
              <div className="info-item">
                <label>Total Impact:</label>
                <span>{stats.livesSaved} lives potentially saved</span>
              </div>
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

export default YourImpact; 