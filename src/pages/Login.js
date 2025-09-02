import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Alert from '../components/Alert';
import './Login.css';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: '', type: 'info' });
  const [showPassword, setShowPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
      // Hardcoded admin login check
      if (
        formData.email.toLowerCase() === 'admin@bdms.com' &&
        formData.password === 'admin123'
      ) {
        const adminUser = {
          id: 'admin',
          fullName: 'Admin',
          email: 'admin@bdms.com',
          role: 'admin',
          location: 'Head Office',
          bloodGroup: 'N/A'
        };
        const sessionData = {
          user: adminUser,
          loggedInAt: new Date().toISOString()
        };
        localStorage.setItem('session', JSON.stringify(sessionData));
        setAlert({
          show: true,
          message: 'Welcome, Admin! You have logged in successfully.',
          type: 'success'
        });
        if (onLogin) {
          onLogin(adminUser);
        }
        setTimeout(() => {
          navigate('/admin');
        }, 1500);
        setIsSubmitting(false);
        return;
      }

      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Find user by email
      const user = users.find(u => 
        u.email.toLowerCase() === formData.email.toLowerCase() && 
        u.password === formData.password
      );

      if (!user) {
        setAlert({
          show: true,
          message: 'Invalid email or password. Please try again.',
          type: 'error'
        });
        setIsSubmitting(false);
        return;
      }

      if (!user.isActive) {
        setAlert({
          show: true,
          message: 'Your account has been deactivated. Please contact support.',
          type: 'error'
        });
        setIsSubmitting(false);
        return;
      }

      // Create session data
      const sessionData = {
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          location: user.location,
          bloodGroup: user.bloodGroup
        },
        loggedInAt: new Date().toISOString()
      };

      // Store session in localStorage
      localStorage.setItem('session', JSON.stringify(sessionData));

      setAlert({
        show: true,
        message: `Welcome back, ${user.fullName}!`,
        type: 'success'
      });

      // Call the parent's onLogin function
      if (onLogin) {
        onLogin(sessionData.user);
      }

      // Redirect after a short delay
      setTimeout(() => {
        navigate('/user-home');
      }, 1500);

    } catch (error) {
      setAlert({
        show: true,
        message: 'Login failed. Please try again.',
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
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1>Welcome Back</h1>
            <p>Sign in to your blood donation account</p>
          </div>

          <Alert 
            message={alert.message}
            type={alert.type}
            show={alert.show}
            onClose={closeAlert}
          />

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`form-control ${errors.email ? 'error' : ''}`}
                placeholder="Enter your email address"
                autoComplete="email"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`form-control ${errors.password ? 'error' : ''}`}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? '🙈' : '👁'}
              </button>
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary login-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="register-link">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="link">
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login; 