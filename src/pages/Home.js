import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

const Home = ({ user, isAuthenticated }) => {
  const navigate = useNavigate();

  const handleDashboardClick = () => {
    navigate('/user-home');
  };

  return (
    <div className="home-page">
      {/* Navigation */}
      <nav className="home-nav">
        <div className="nav-container">
          <div className="nav-brand">
            <div className="brand-icon">🩸</div>
            <span className="brand-name">BloodConnect</span>
          </div>
          {isAuthenticated ? (
            <div className="nav-actions">
              <span className="welcome-text">Welcome, {user?.fullName || user?.name || 'User'}</span>
              <button className="nav-btn primary" onClick={handleDashboardClick}>
                Dashboard
              </button>
            </div>
          ) : (
            <div className="nav-actions">
              <Link to="/login" className="nav-btn secondary">Sign In</Link>
              <Link to="/register" className="nav-btn primary">Get Started</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Save Lives Through
                <span className="highlight"> Blood Donation</span>
              </h1>
              <p className="hero-subtitle">
                Join thousands of donors who are making a difference every day. 
                Your blood donation can save up to 3 lives.
              </p>
              
              {!isAuthenticated && (
                <div className="hero-actions">
                  <Link to="/login" className="cta-button primary">
                    <span className="btn-icon">🔑</span>
                    Sign In
                  </Link>
                  <Link to="/register" className="cta-button secondary">
                    <span className="btn-icon">✨</span>
                    Register
                  </Link>
                </div>
              )}
            </div>
            
            <div className="hero-visual">
              <div className="hero-image">
                <div className="floating-elements">
                  <div className="float-item blood-drop">🩸</div>
                  <div className="float-item heart">❤️</div>
                  <div className="float-item cross">🏥</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Lives Saved</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">25,000+</div>
              <div className="stat-label">Active Donors</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100+</div>
              <div className="stat-label">Cities Covered</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose BloodConnect?</h2>
            <p className="section-subtitle">
              We make blood donation and requests simple, safe, and efficient
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🩸</div>
              <h3 className="feature-title">Easy Donation</h3>
              <p className="feature-description">
                Simple and quick blood donation process with professional medical staff and convenient scheduling.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3 className="feature-title">Find Blood Quickly</h3>
              <p className="feature-description">
                Locate blood donors and blood banks in your area instantly with our advanced search system.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Real-time Updates</h3>
              <p className="feature-description">
                Get instant notifications about blood requests, donation schedules, and emergency needs.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Safe & Secure</h3>
              <p className="feature-description">
                Your personal information is protected with industry-standard security and privacy measures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="brand-logo">
                <span className="brand-icon">🩸</span>
                <span className="brand-name">BloodConnect</span>
              </div>
              <p className="footer-description">
                Connecting donors with those in need, one drop at a time.
              </p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column">
                <h4>Quick Links</h4>
                <Link to="/">Home</Link>
                <Link to="/register">Become a Donor</Link>
                <Link to="/search-donors">Find Donors</Link>
                <Link to="/login">Sign In</Link>
              </div>
              
              <div className="footer-column">
                <h4>Support</h4>
                <a href="#help">Help Center</a>
                <a href="#contact">Contact Us</a>
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
              </div>
              
              <div className="footer-column">
                <h4>Resources</h4>
                <a href="#eligibility">Donation Eligibility</a>
                <a href="#process">Donation Process</a>
                <a href="#faq">FAQ</a>
                <a href="#emergency">Emergency</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 BloodConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

 