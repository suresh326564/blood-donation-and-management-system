import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Alert from '../components/Alert';
import './Register.css';

const Register = ({ onRegister }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
    bloodGroup: '',
    userType: 'donor'
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: '', type: 'info' });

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

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Confirm Password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Location validation
    if (!formData.location) {
      newErrors.location = 'Location is required';
    }

    // Blood Group validation
    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setAlert({
        show: true,
        message: 'Please fix the errors in the form',
        type: 'error'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const userExists = existingUsers.find(user => user.email === formData.email);
      
      if (userExists) {
        setAlert({
          show: true,
          message: 'A user with this email already exists',
          type: 'error'
        });
        setIsSubmitting(false);
        return;
      }

      // Create new user object
      const newUser = {
        id: Date.now().toString(),
        fullName: formData.fullName.trim(),
        email: formData.email.toLowerCase(),
        password: formData.password, // In a real app, this should be hashed
        location: formData.location,
        bloodGroup: formData.bloodGroup,
        role: formData.userType,
        createdAt: new Date().toISOString(),
        isActive: true
      };

      // Store user in localStorage
      existingUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(existingUsers));

      // Create session
      const sessionData = {
        user: {
          id: newUser.id,
          fullName: newUser.fullName,
          email: newUser.email,
          role: newUser.role,
          location: newUser.location,
          bloodGroup: newUser.bloodGroup
        },
        loggedInAt: new Date().toISOString()
      };
      
      localStorage.setItem('session', JSON.stringify(sessionData));

      setAlert({
        show: true,
        message: `Welcome ${newUser.fullName}! Registration successful.`,
        type: 'success'
      });

      // Call the parent's onRegister function
      if (onRegister) {
        onRegister(sessionData.user);
      }

      // Redirect after a short delay
      setTimeout(() => {
        navigate('/user-home');
      }, 1500);

    } catch (error) {
      setAlert({
        show: true,
        message: 'Registration failed. Please try again.',
        type: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeAlert = () => {
    setAlert({ show: false, message: '', type: 'info' });
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-card">
          <div className="register-header">
            <h1>Create Account</h1>
            <p>Join our blood donation community</p>
          </div>

          <Alert 
            message={alert.message}
            type={alert.type}
            show={alert.show}
            onClose={closeAlert}
          />

          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label htmlFor="fullName">Full Name *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className={`form-control ${errors.fullName ? 'error' : ''}`}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-control ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email address"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">Password *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`form-control ${errors.password ? 'error' : ''}`}
                  placeholder="Create a password"
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`form-control ${errors.confirmPassword ? 'error' : ''}`}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <select
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className={`form-control ${errors.location ? 'error' : ''}`}
              >
                <option value="">Select location</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
              {errors.location && <span className="error-message">{errors.location}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="bloodGroup">Blood Group *</label>
              <select
                id="bloodGroup"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleInputChange}
                className={`form-control ${errors.bloodGroup ? 'error' : ''}`}
              >
                <option value="">Select blood group</option>
                {bloodGroups.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
              {errors.bloodGroup && <span className="error-message">{errors.bloodGroup}</span>}
            </div>

            <div className="form-group">
              <label>I want to register as: *</label>
              <div className="role-selection">
                <label className="role-option">
                  <input
                    type="radio"
                    name="userType"
                    value="donor"
                    checked={formData.userType === 'donor'}
                    onChange={handleInputChange}
                  />
                  <div className="role-card">
                    <div className="role-icon">🩸</div>
                    <div className="role-content">
                      <h3>Blood Donor</h3>
                      <p>I want to donate blood and help save lives</p>
                    </div>
                  </div>
                </label>

                <label className="role-option">
                  <input
                    type="radio"
                    name="userType"
                    value="recipient"
                    checked={formData.userType === 'recipient'}
                    onChange={handleInputChange}
                  />
                  <div className="role-card">
                    <div className="role-icon">🏥</div>
                    <div className="role-content">
                      <h3>Blood Recipient</h3>
                      <p>I need blood or want to request blood</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary register-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="login-link">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register; 