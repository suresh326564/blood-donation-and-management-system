import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import './SearchDonors.css';

const SearchDonors = ({ user }) => {
  const navigate = useNavigate();
  const [searchForm, setSearchForm] = useState({
    bloodGroup: '',
    location: '',
    radius: '10'
  });
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: '', type: 'info' });

  // Mock donor data
  const mockDonors = [
    {
      id: 1,
      name: 'Ram Sharma',
      bloodGroup: 'O+',
      location: 'Kathmandu',
      lastDonation: '2024-01-15',
      totalDonations: 12,
      contact: 'ram.sharma@email.com',
      phone: '+977-985-1234567',
      isAvailable: true
    },
    {
      id: 2,
      name: 'Sita Thapa',
      bloodGroup: 'A+',
      location: 'Pokhara',
      lastDonation: '2024-01-10',
      totalDonations: 8,
      contact: 'sita.thapa@email.com',
      phone: '+977-985-1234568',
      isAvailable: true
    },
    {
      id: 3,
      name: 'Hari Gurung',
      bloodGroup: 'O+',
      location: 'Lalitpur',
      lastDonation: '2024-01-20',
      totalDonations: 15,
      contact: 'hari.gurung@email.com',
      phone: '+977-985-1234569',
      isAvailable: false
    },
    {
      id: 4,
      name: 'Gita Tamang',
      bloodGroup: 'B+',
      location: 'Bharatpur',
      lastDonation: '2024-01-05',
      totalDonations: 6,
      contact: 'gita.tamang@email.com',
      phone: '+977-985-1234570',
      isAvailable: true
    },
    {
      id: 5,
      name: 'Bikash Rai',
      bloodGroup: 'AB+',
      location: 'Biratnagar',
      lastDonation: '2024-01-12',
      totalDonations: 10,
      contact: 'bikash.rai@email.com',
      phone: '+977-985-1234571',
      isAvailable: true
    },
    {
      id: 6,
      name: 'Anita Limbu',
      bloodGroup: 'O-',
      location: 'Dharan',
      lastDonation: '2024-01-18',
      totalDonations: 9,
      contact: 'anita.limbu@email.com',
      phone: '+977-985-1234572',
      isAvailable: true
    },
    {
      id: 7,
      name: 'Prakash Magar',
      bloodGroup: 'A-',
      location: 'Butwal',
      lastDonation: '2024-01-08',
      totalDonations: 11,
      contact: 'prakash.magar@email.com',
      phone: '+977-985-1234573',
      isAvailable: true
    }
  ];

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const locations = [
    'Kathmandu', 'Pokhara', 'Lalitpur', 'Bharatpur', 'Biratnagar', 
    'Birgunj', 'Dharan', 'Butwal', 'Dhangadhi', 'Nepalgunj',
    'Itahari', 'Hetauda', 'Bhaktapur', 'Janakpur', 'Dhulikhel',
    'Banepa', 'Panauti', 'Kirtipur', 'Madhyapur Thimi', 'Bhaktapur',
    'Lalitpur', 'Kirtipur', 'Thimi', 'Godawari', 'Chandragiri',
    'Shankharapur', 'Kageshwari Manohara', 'Gokarneshwar', 'Budhanilkantha', 'Tarakeshwar',
    'Suryabinayak', 'Changunarayan', 'Nagarkot', 'Kakani', 'Shivapuri',
    'Chitwan', 'Nawalparasi', 'Rupandehi', 'Kapilvastu', 'Dang',
    'Banke', 'Bardiya', 'Surkhet', 'Dailekh', 'Jajarkot',
    'Salyan', 'Rukum', 'Rolpa', 'Pyuthan', 'Dolpa',
    'Jumla', 'Kalikot', 'Mugu', 'Humla', 'Bajura',
    'Bajhang', 'Achham', 'Doti', 'Kailali', 'Kanchanpur',
    'Dadeldhura', 'Baitadi', 'Darchula', 'Bhojpur', 'Sankhuwasabha',
    'Terhathum', 'Panchthar', 'Taplejung', 'Solukhumbu', 'Khotang',
    'Udayapur', 'Saptari', 'Siraha', 'Dhanusha', 'Mahottari',
    'Sarlahi', 'Rautahat', 'Bara', 'Parsa', 'Chitwan',
    'Makwanpur', 'Dhading', 'Nuwakot', 'Rasuwa', 'Sindhupalchok',
    'Dolakha', 'Ramechhap', 'Sindhuli', 'Kavrepalanchok', 'Lalitpur',
    'Bhaktapur', 'Kathmandu Valley', 'Mustang', 'Manang', 'Lamjung',
    'Gorkha', 'Tanahun', 'Syangja', 'Kaski', 'Myagdi',
    'Baglung', 'Parbat', 'Gulmi', 'Palpa', 'Arghakhanchi',
    'Pyuthan', 'Rolpa', 'Rukum', 'Salyan', 'Dang',
    'Banke', 'Bardiya', 'Surkhet', 'Dailekh', 'Jajarkot',
    'Dolpa', 'Jumla', 'Kalikot', 'Mugu', 'Humla',
    'Bajura', 'Bajhang', 'Achham', 'Doti', 'Kailali',
    'Kanchanpur', 'Dadeldhura', 'Baitadi', 'Darchula'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      let filteredDonors = mockDonors;
      
      // If no criteria selected, show all available donors
      if (!searchForm.bloodGroup && !searchForm.location) {
        filteredDonors = mockDonors.filter(donor => donor.isAvailable);
      } else {
        // Apply filters if criteria are selected
        if (searchForm.bloodGroup) {
          filteredDonors = filteredDonors.filter(donor => 
            donor.bloodGroup === searchForm.bloodGroup
          );
        }
        
        if (searchForm.location) {
          filteredDonors = filteredDonors.filter(donor => 
            donor.location.toLowerCase() === searchForm.location.toLowerCase()
          );
        }
      }

      setSearchResults(filteredDonors);
      setIsSearching(false);
      
      if (filteredDonors.length === 0) {
        setAlert({
          show: true,
          message: 'No donors found matching your criteria. Try different search options.',
          type: 'info'
        });
      } else {
        setAlert({
          show: true,
          message: `Found ${filteredDonors.length} donor(s) matching your criteria`,
          type: 'success'
        });
      }
    }, 1000);
  };

  const handleClearSearch = () => {
    setSearchForm({
      bloodGroup: '',
      location: '',
      radius: '10'
    });
    setSearchResults([]);
    setAlert({ show: false, message: '', type: 'info' });
  };

  const handleContactDonor = (donor) => {
    setAlert({
      show: true,
      message: `Contact request sent to ${donor.name}. They will be notified.`,
      type: 'success'
    });
  };

  const closeAlert = () => {
    setAlert({ show: false, message: '', type: 'info' });
  };

  return (
    <div className="search-donors-page">
      <div className="container">
        <div className="page-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/user-home')}
          >
            ← Back to Home
          </button>
          <h1>Search Donors</h1>
        </div>

        <div className="search-content">
          {/* Alert */}
          <Alert 
            message={alert.message}
            type={alert.type}
            show={alert.show}
            onClose={closeAlert}
          />

          {/* Search Form */}
          <div className="search-form-card">
            <h2>Find Blood Donors</h2>
            <p>Search for available donors by blood group and location</p>
            
            <form onSubmit={handleSearch} className="search-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="bloodGroup">Blood Group</label>
                  <select
                    id="bloodGroup"
                    name="bloodGroup"
                    value={searchForm.bloodGroup}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    <option value="">Select Blood Group</option>
                    {bloodGroups.map(group => (
                      <option key={group} value={group}>{group}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <select
                    id="location"
                    name="location"
                    value={searchForm.location}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    <option value="">Select Location</option>
                    {locations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="radius">Search Radius (miles)</label>
                  <select
                    id="radius"
                    name="radius"
                    value={searchForm.radius}
                    onChange={handleInputChange}
                    className="form-control"
                  >
                    <option value="5">5 miles</option>
                    <option value="10">10 miles</option>
                    <option value="25">25 miles</option>
                    <option value="50">50 miles</option>
                  </select>
                </div>
              </div>
              
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSearching}
                >
                  {isSearching ? 'Searching...' : 'Search Donors'}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleClearSearch}
                >
                  Clear
                </button>
              </div>
            </form>
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="results-card">
              <h3>Search Results ({searchResults.length})</h3>
              <div className="donors-grid">
                {searchResults.map(donor => (
                  <div key={donor.id} className="donor-card">
                    <div className="donor-header">
                      <div className="donor-avatar">
                        {donor.name.charAt(0)}
                      </div>
                      <div className="donor-status">
                        <span className={`status-badge ${donor.isAvailable ? 'available' : 'unavailable'}`}>
                          {donor.isAvailable ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="donor-info">
                      <h4>{donor.name}</h4>
                      <div className="donor-details">
                        <div className="detail-item">
                          <span className="label">Blood Group:</span>
                          <span className="value blood-group">{donor.bloodGroup}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Location:</span>
                          <span className="value">{donor.location}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Last Donation:</span>
                          <span className="value">{new Date(donor.lastDonation).toLocaleDateString()}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Total Donations:</span>
                          <span className="value">{donor.totalDonations}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="donor-actions">
                      <button 
                        className="btn btn-primary btn-sm"
                        onClick={() => handleContactDonor(donor)}
                        disabled={!donor.isAvailable}
                      >
                        Contact Donor
                      </button>
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => navigate(`/donor-profile/${donor.id}`)}
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Results State */}
          {searchResults.length === 0 && !isSearching && (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No donors found</h3>
              <p>Try adjusting your search criteria or expanding your search radius.</p>
            </div>
          )}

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

export default SearchDonors; 