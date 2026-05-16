import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

export default function Login() {
  const navigate = useNavigate();
  const { user, login } = useAuth();
  
  const [role, setRole] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Prevent navigating to login if already logged in
    if (user) {
      navigate(user.route, { replace: true });
    }
  }, [user, navigate]);

  const hardcodedUsers = {
    Admin: { name: 'Admin User', role: 'Admin', email: 'admin@safestaypk.com', password: 'password123', route: '/admin-dashboard' },
    Owner: { name: 'Ahmad Khan', role: 'Owner', email: 'owner@safestaypk.com', password: 'password123', route: '/owner-dashboard' },
    Student: { name: 'Ahmad Khan', role: 'Student', email: 'student@safestaypk.com', password: 'password123', route: '/student-dashboard' },
    Guardian: { name: 'Ahmad Khan', role: 'Guardian', email: 'guardian@safestaypk.com', password: 'password123', route: '/guardian-dashboard' }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    const hardcodedUser = hardcodedUsers[role];
    if (email === hardcodedUser.email && password === hardcodedUser.password) {
      login(hardcodedUser);
      navigate(hardcodedUser.route);
    } else {
      setError('Invalid email or password for the selected role.');
    }
  };

  return (
    <div className="login-layout">
      {/* Left Form Panel */}
      <div className="login-form-panel">
        <div className="login-header">
          <Shield size={32} className="text-primary-light" />
          <h2>SafeStayPK</h2>
        </div>
        <p className="login-subtitle">Secure accommodation platform for students</p>

        <form onSubmit={handleLogin} className="login-form">
          {error && <div className="login-error" style={{color: 'red', fontSize: '0.875rem', marginBottom: '1rem'}}>{error}</div>}
          <div className="form-group">
            <label>Select Your Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="form-input">
              <option value="Admin">Admin</option>
              <option value="Owner">Owner</option>
              <option value="Student">Student</option>
              <option value="Guardian">Guardian</option>
            </select>
          </div>

          <div className="toggle-group">
            <button type="button" className="toggle-btn active">Login</button>
            <button type="button" className="toggle-btn">Register</button>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <span className="icon">✉</span>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required 
                className="form-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <span className="icon">🔒</span>
              <input 
                type="password" 
                placeholder="Enter your password" 
                required 
                className="form-input" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-between">
            <label className="checkbox-label">
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>

          <button type="submit" className="btn btn-primary w-full sign-in-btn">
            Sign In
          </button>

          <div className="divider">
            <span>Or continue with</span>
          </div>

          <div className="social-login">
            <button type="button" className="btn-outline social-btn">
               <span className="g-icon">G</span> Google
            </button>
            <button type="button" className="btn-outline social-btn">
               <span className="fb-icon">f</span> Facebook
            </button>
          </div>
        </form>
      </div>

      {/* Right Info Panel */}
      <div className="login-info-panel">
        <div className="info-content">
          <img src="/images/9.jpeg" alt="Hostel Building" className="w-full h-auto object-cover rounded-xl shadow-lg mb-6" style={{ maxHeight: '250px' }} />
          <h2>Welcome to SafeStayPK</h2>
          <p>Find secure and verified accommodation for students across Pakistan. Connect with trusted property owners and guardians.</p>
          
          <div className="info-stats">
            <div className="stat">
              <h3>500+</h3>
              <span>Verified Properties</span>
            </div>
            <div className="stat">
              <h3>1000+</h3>
              <span>Happy Students</span>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <span>Cities Covered</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
