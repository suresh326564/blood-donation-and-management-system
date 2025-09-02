import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import LogoutModal from '../components/LogoutModal';
import './UserHome.css';

const UserHome = ({ user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [currentRole, setCurrentRole] = useState(user?.role || 'donor');
  const [alert, setAlert] = useState({ show: false, message: '', type: 'info' });
  const navigate = useNavigate();

  const notifications = [
    {
      id: 1,
      type: 'info',
      message: 'Your next donation is scheduled for February 20, 2024',
      date: '2024-01-25'
    },
    {
      id: 2,
      type: 'success',
      message: 'Thank you for your donation on January 15, 2024',
      date: '2024-01-16'
    },
    {
      id: 3,
      type: 'warning',
      message: 'Please update your contact information',
      date: '2024-01-10'
    }
  ];

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNotificationToggle = () => {
    setShowNotifications(!showNotifications);
  };

  const handleMenuClick = (route) => {
    setIsMenuOpen(false);
    navigate(route);
  };

  const handleRoleToggle = () => {
    const newRole = currentRole === 'donor' ? 'recipient' : 'donor';
    setCurrentRole(newRole);
    setAlert({
      show: true,
      message: `Switched to ${newRole} mode`,
      type: 'success'
    });
  };

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  const handleLogoutCancel = () => {
    setShowLogoutModal(false);
  };

  const closeAlert = () => {
    setAlert({ show: false, message: '', type: 'info' });
  };

  const getWelcomeMessage = () => {
    if (currentRole === 'donor') {
      return "Manage your blood donation activities and track your impact.";
    } else if (currentRole === 'recipient') {
      return "Manage your blood requests and track your status.";
    }
    return "Welcome to the blood donation platform.";
  };

  const getMenuItems = () => {
    if (currentRole === 'donor') {
      return [
        { label: 'Eligibility Status', route: '/eligibility' },
        { label: 'Your Impact', route: '/impact' },
        { label: 'Upcoming Donations', route: '/upcoming-donations' },
        { label: 'Recent Donations', route: '/recent-donations' },
        { label: 'History', route: '/history' }
      ];
    } else if (currentRole === 'recipient') {
      return [
        { label: 'Your Impact', route: '/impact' },
        { label: 'Upcoming Requests', route: '/upcoming-requests' },
        { label: 'Recent Requests', route: '/recent-requests' },
        { label: 'History', route: '/history' }
      ];
    }
    return [];
  };

  const getQuickActions = () => {
    if (currentRole === 'donor') {
      return [];
    } else {
      return [
        {
          label: 'Find Blood Donors',
          icon: '🩸',
          action: () => navigate('/search-donors'),
          color: '#dc3545'
        }
      ];
    }
  };

  return (
    <div className="user-home">
      {/* Alert */}
      <Alert 
        message={alert.message}
        type={alert.type}
        show={alert.show}
        onClose={closeAlert}
      />

      {/* Logout Modal */}
      <LogoutModal 
        isOpen={showLogoutModal}
        onConfirm={handleLogoutConfirm}
        onCancel={handleLogoutCancel}
      />

      {/* Header with Hamburger Menu and Notification */}
      <header className="user-header">
        <div className="header-left">
          <button 
            className="hamburger-menu"
            onClick={handleMenuToggle}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <h1>Blood Donation Platform</h1>
        </div>
        
        <div className="header-right">
          {/* Role Toggle */}
          <div className="role-toggle">
            <button 
              className={`role-btn ${currentRole === 'donor' ? 'active' : ''}`}
              onClick={handleRoleToggle}
            >
              Donor
            </button>
            <button 
              className={`role-btn ${currentRole === 'recipient' ? 'active' : ''}`}
              onClick={handleRoleToggle}
            >
              Recipient
            </button>
          </div>

          <div className="notification-container">
            <button 
              className="notification-icon"
              onClick={handleNotificationToggle}
              aria-label="Notifications"
            >
              🔔
              {notifications.length > 0 && (
                <span className="notification-badge">{notifications.length}</span>
              )}
            </button>
            
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <h3>Notifications</h3>
                  <button 
                    className="close-notifications"
                    onClick={handleNotificationToggle}
                  >
                    ×
                  </button>
                </div>
                <div className="notification-list">
                  {notifications.map(notification => (
                    <div key={notification.id} className={`notification-item ${notification.type}`}>
                      <div className="notification-icon-small">
                        {notification.type === 'success' ? '✅' : 
                         notification.type === 'warning' ? '⚠️' : 'ℹ️'}
                      </div>
                      <div className="notification-content">
                        <p>{notification.message}</p>
                        <small>{new Date(notification.date).toLocaleDateString()}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="user-info">
            <span className="user-name">{user?.fullName || user?.name || 'User'}</span>
            <button className="logout-btn" onClick={handleLogoutClick}>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Hamburger Menu Sidebar */}
      <div className={`sidebar ${isMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Menu</h3>
          <button 
            className="close-sidebar"
            onClick={handleMenuToggle}
          >
            ×
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            {getMenuItems().map((item, index) => (
              <li key={index}>
                <button 
                  className="menu-item"
                  onClick={() => handleMenuClick(item.route)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isMenuOpen && (
        <div className="sidebar-overlay" onClick={handleMenuToggle}></div>
      )}

      {/* Main Content */}
      <main className="user-main-content">
        <div className="welcome-section">
          <div className="welcome-card">
            <div className="welcome-icon">
              {currentRole === 'donor' ? '🩸' : '🏥'}
            </div>
            <h2>Welcome back, {user?.fullName || user?.name || 'User'}!</h2>
            <p>{getWelcomeMessage()}</p>
            
            {/* Quick Actions */}
            {getQuickActions().length > 0 && (
              <div className="quick-actions">
                {getQuickActions().map((action, index) => (
                  <button 
                    key={index}
                    className="quick-action-btn"
                    onClick={action.action}
                    style={{ '--action-color': action.color }}
                  >
                    <span className="action-icon">{action.icon}</span>
                    <span className="action-label">{action.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Role Indicator */}
            <div className="role-indicator">
              <span className="role-badge">
                Currently in {currentRole} mode
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserHome; 