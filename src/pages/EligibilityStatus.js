import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EligibilityStatus.css';

const EligibilityStatus = ({ user }) => {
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
          status: 'completed'
        },
        {
          id: 2,
          date: '2023-12-20',
          bloodGroup: 'O+',
          units: 1,
          location: 'Red Cross Center',
          status: 'completed'
        }
      ]);
      
      setIsLoading(false);
    };

    loadData();
  }, []);

  const getEligibilityStatus = () => {
    const lastDonation = donationHistory[0];
    if (!lastDonation) return { 
      status: 'eligible', 
      message: 'You are eligible to donate',
      details: 'No previous donations found. You can donate blood.'
    };
    
    const lastDonationDate = new Date(lastDonation.date);
    const today = new Date();
    const daysSinceLastDonation = Math.floor((today - lastDonationDate) / (1000 * 60 * 60 * 24));
    
    if (daysSinceLastDonation < 56) {
      const daysRemaining = 56 - daysSinceLastDonation;
      return {
        status: 'ineligible',
        message: `You can donate again in ${daysRemaining} days`,
        details: `Your last donation was on ${lastDonationDate.toLocaleDateString()}. Blood donors must wait at least 56 days between donations.`
      };
    }
    
    return { 
      status: 'eligible', 
      message: 'You are eligible to donate',
      details: `Your last donation was on ${lastDonationDate.toLocaleDateString()}. You have completed the required waiting period.`
    };
  };

  const eligibility = getEligibilityStatus();

  if (isLoading) {
    return (
      <div className="eligibility-loading">
        <div className="spinner"></div>
        <p>Loading eligibility status...</p>
      </div>
    );
  }

  return (
    <div className="eligibility-status-page">
      <div className="container">
        <div className="page-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/user-home')}
          >
            ← Back to Home
          </button>
          <h1>Eligibility Status</h1>
        </div>

        <div className="eligibility-content">
          {/* Main Status Card */}
          <div className={`status-card ${eligibility.status}`}>
            <div className="status-icon">
              {eligibility.status === 'eligible' ? '✅' : '⏳'}
            </div>
            <div className="status-content">
              <h2>{eligibility.status === 'eligible' ? 'Eligible to Donate' : 'Not Yet Eligible'}</h2>
              <p className="status-message">{eligibility.message}</p>
              <p className="status-details">{eligibility.details}</p>
            </div>
          </div>

          {/* Eligibility Requirements */}
          <div className="requirements-card">
            <h3>Blood Donation Requirements</h3>
            <div className="requirements-list">
              <div className="requirement-item">
                <div className="requirement-icon">🩸</div>
                <div className="requirement-content">
                  <h4>Age Requirement</h4>
                  <p>Must be at least 17 years old (16 with parental consent in some states)</p>
                </div>
              </div>
              
              <div className="requirement-item">
                <div className="requirement-icon">⚖️</div>
                <div className="requirement-content">
                  <h4>Weight Requirement</h4>
                  <p>Must weigh at least 110 pounds (50 kg)</p>
                </div>
              </div>
              
              <div className="requirement-item">
                <div className="requirement-icon">🕒</div>
                <div className="requirement-content">
                  <h4>Time Between Donations</h4>
                  <p>Must wait at least 56 days between whole blood donations</p>
                </div>
              </div>
              
              <div className="requirement-item">
                <div className="requirement-icon">💊</div>
                <div className="requirement-content">
                  <h4>Health Status</h4>
                  <p>Must be in good health and feeling well on the day of donation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Donation History */}
          <div className="history-card">
            <h3>Recent Donation History</h3>
            {donationHistory.length > 0 ? (
              <div className="donation-list">
                {donationHistory.map(donation => (
                  <div key={donation.id} className="donation-item">
                    <div className="donation-date">
                      <div className="date">{new Date(donation.date).toLocaleDateString()}</div>
                      <div className="time-ago">
                        {Math.floor((new Date() - new Date(donation.date)) / (1000 * 60 * 60 * 24))} days ago
                      </div>
                    </div>
                    <div className="donation-details">
                      <h4>{donation.bloodGroup} - {donation.units} unit</h4>
                      <p>{donation.location}</p>
                    </div>
                    <div className="donation-status completed">
                      Completed
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-history">No donation history found.</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            {eligibility.status === 'eligible' && (
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/schedule-donation')}
              >
                Schedule Donation
              </button>
            )}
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

export default EligibilityStatus; 