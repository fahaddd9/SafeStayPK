import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Users, PhoneCall, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css'; // Let's make an explicit Home CSS if needed, or inline

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="home-layout">
      {/* Header */}
      <header className="home-header">
        <div className="home-logo" onClick={() => window.location.reload()} style={{ cursor: 'pointer' }}>
          <Shield className="logo-icon" size={24} />
          <span>SafeStayPK</span>
        </div>
        <nav className="home-nav">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
        <div className="home-actions">
          {user ? (
            <button onClick={() => navigate(`/${user.role}-dashboard`)} className="btn btn-outline">Dashboard</button>
          ) : (
            <Link to="/login" className="btn btn-outline">Login</Link>
          )}
          <a href="#" onClick={(e) => e.preventDefault()} className="btn btn-primary" style={{ cursor: 'not-allowed', opacity: 0.6 }}>Sign Up</a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Find Safe & Verified Hostels for Students in Pakistan</h1>
          <p>Connect with trusted hostel accommodations that prioritize student safety, comfort, and academic success across Pakistan.</p>
          
          <div className="hero-search-box">
            <div className="search-field">
              <label>City</label>
              <div className="select-wrapper">
                <select defaultValue="">
                  <option disabled value="">Select City</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>
            <div className="search-field">
              <label>Budget</label>
              <div className="select-wrapper">
                <select defaultValue="">
                  <option disabled value="">Select Budget</option>
                  <option value="Below 10000">Below 10,000</option>
                  <option value="10000-20000">10,000 - 20,000</option>
                  <option value="20000-30000">20,000 - 30,000</option>
                  <option value="Above 30000">Above 30,000</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>
            <div className="search-field">
              <label>Gender</label>
              <div className="select-wrapper">
                <select defaultValue="">
                  <option disabled value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>
            <button className="btn btn-primary btn-search">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              Search
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/10.jpeg" alt="Hostel Building" className="w-full h-auto object-cover rounded-xl shadow-lg" style={{ maxHeight: '400px' }} />
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="features-section">
        <h2>Why Choose SafeStayPK?</h2>
        <p className="features-subtitle">We ensure every hostel meets our strict safety and quality standards for student accommodation.</p>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper"><Shield /></div>
            <h3>Verified Hostels</h3>
            <p>Every hostel undergoes thorough verification including safety checks, facility inspections, and background verification of management.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper"><Users /></div>
            <h3>Guardian Approval</h3>
            <p>Parents and guardians receive real-time updates and can approve accommodation choices through our secure platform.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper"><PhoneCall /></div>
            <h3>SOS Safety</h3>
            <p>24/7 emergency support system with instant alerts to guardians and local authorities for student safety.</p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <div className="trust-image w-full md:w-1/2">
          <img src="/images/77.jpeg" alt="Trusted Students" className="w-full h-auto object-cover rounded-xl shadow-lg" style={{ maxHeight: '400px' }} />
        </div>
        <div className="trust-content">
          <h2>Trusted by Students & Parents Across Pakistan</h2>
          <p>SafeStayPK bridges the gap between students seeking quality accommodation and parents wanting peace of mind. Our platform ensures every hostel meets international safety standards while providing affordable options for students.</p>
          <p>With over 500+ verified hostels across major cities, we're committed to making student accommodation search simple, safe, and reliable.</p>
          
          <div className="trust-stats">
            <div className="stat-item">
              <h4>500+</h4>
              <span>Verified Hostels</span>
            </div>
            <div className="stat-item">
              <h4>15K+</h4>
              <span>Happy Students</span>
            </div>
            <div className="stat-item">
              <h4>25+</h4>
              <span>Cities Covered</span>
            </div>
          </div>
          
          <button className="btn btn-primary mt-4">Get Started Today →</button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="home-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <Shield size={20} />
              <span>SafeStayPK</span>
            </div>
            <p>Pakistan's most trusted platform for verified student hostel accommodations. Ensuring safety, comfort, and peace of mind for students and parents.</p>
            <div className="social-links">
               <div className="social-icon">f</div>
               <div className="social-icon">t</div>
               <div className="social-icon">ig</div>
               <div className="social-icon">in</div>
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#">Find Hostels</a>
            <a href="#">List Your Property</a>
            <a href="#">Safety Guidelines</a>
            <a href="#">Help Center</a>
          </div>
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <p>+92 300 1234567</p>
            <p>info@safestaypk.com</p>
            <p>Gulshan-e-Iqbal, Karachi, Pakistan</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 SafeStayPK. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </footer>
    </div>
  );
}
