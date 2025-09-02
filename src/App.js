import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserHome from './pages/UserHome';
import DonorDashboard from './pages/DonorDashboard';
import RecipientRequest from './pages/RecipientRequest';
import AdminPanel from './pages/AdminPanel';
import RecipientDashboard from './pages/RecipientDashboard';
import EligibilityStatus from './pages/EligibilityStatus';
import YourImpact from './pages/YourImpact';
import UpcomingDonations from './pages/UpcomingDonations';
import RecentDonations from './pages/RecentDonations';
import RequestStatus from './pages/RequestStatus';
import SearchDonors from './pages/SearchDonors';
import History from './pages/History';
import './App.css';

function AppRoutes({ user, isAuthenticated, logout, login }) {
  const location = useLocation();
  
  return (
    <div className="App">
      {location.pathname !== '/' && !isAuthenticated && (
        <Navbar 
          user={user} 
          isAuthenticated={isAuthenticated} 
          onLogout={logout} 
        />
      )}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home user={user} isAuthenticated={isAuthenticated} />} />
          
          {/* Authentication Routes */}
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
              <Navigate to="/user-home" /> : 
              <Login onLogin={login} />
            } 
          />
          <Route 
            path="/register" 
            element={
              isAuthenticated ? 
              <Navigate to="/user-home" /> : 
              <Register onRegister={login} />
            } 
          />
          
          {/* Protected Routes */}
          <Route 
            path="/user-home" 
            element={
              isAuthenticated ? 
              <UserHome user={user} onLogout={logout} /> : 
              <Navigate to="/login" />
            } 
          />
          
          {/* Dashboard Routes */}
          <Route 
            path="/donor-dashboard" 
            element={
              isAuthenticated && user?.role === 'donor' ? 
              <DonorDashboard user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/recipient-dashboard" 
            element={
              isAuthenticated && user?.role === 'recipient' ? 
              <RecipientDashboard user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          
          {/* Request Routes */}
          <Route 
            path="/request-blood" 
            element={
              isAuthenticated && user?.role === 'recipient' ? 
              <RecipientRequest user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              isAuthenticated && user?.role === 'admin' ? 
              <AdminPanel user={user} onLogout={logout} /> : 
              <Navigate to="/login" />
            } 
          />
          
          {/* Donor-specific routes */}
          <Route 
            path="/eligibility" 
            element={
              isAuthenticated ? 
              <EligibilityStatus user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/impact" 
            element={
              isAuthenticated ? 
              <YourImpact user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/upcoming-donations" 
            element={
              isAuthenticated ? 
              <UpcomingDonations user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/recent-donations" 
            element={
              isAuthenticated ? 
              <RecentDonations user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          
          {/* Recipient-specific routes */}
          <Route 
            path="/request-status" 
            element={
              isAuthenticated ? 
              <RequestStatus user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/upcoming-requests" 
            element={
              isAuthenticated && user?.role === 'recipient' ? 
              <RecipientDashboard user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/recent-requests" 
            element={
              isAuthenticated && user?.role === 'recipient' ? 
              <RecipientDashboard user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          
          {/* Shared Routes */}
          <Route 
            path="/search-donors" 
            element={
              isAuthenticated ? 
              <SearchDonors user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/history" 
            element={
              isAuthenticated ? 
              <History user={user} /> : 
              <Navigate to="/login" />
            } 
          />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing session on app load
  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const session = localStorage.getItem('session');
        if (session) {
          const sessionData = JSON.parse(session);
          const now = new Date();
          const loginTime = new Date(sessionData.loggedInAt);
          
          // Check if session is less than 24 hours old
          const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
          
          if (hoursDiff < 24) {
            setUser(sessionData.user);
            setIsAuthenticated(true);
          } else {
            // Session expired, clear it
            localStorage.removeItem('session');
            setUser(null);
            setIsAuthenticated(false);
          }
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
        localStorage.removeItem('session');
        setUser(null);
        setIsAuthenticated(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    
    // Update session in localStorage
    const sessionData = {
      user: userData,
      loggedInAt: new Date().toISOString()
    };
    localStorage.setItem('session', JSON.stringify(sessionData));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('session');
  };

  return (
    <Router>
      <AppRoutes 
        user={user} 
        isAuthenticated={isAuthenticated} 
        logout={logout} 
        login={login} 
      />
    </Router>
  );
}

export default App; 