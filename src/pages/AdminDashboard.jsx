import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, LayoutDashboard, Users, Building, AlertTriangle, Bell, LogOut, ChevronDown, Check, X, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Admin.css';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  
  const [registrations, setRegistrations] = useState([
    { id: 1, name: 'Ahmad Khan', email: 'ahmad@email.com', hostel: 'Green Valley Hostel', status: 'Under Review', statusClass: 'badge-warning' },
    { id: 2, name: 'Hassan Ali', email: 'hassan@email.com', hostel: 'City Center Lodge', status: 'Documents Complete', statusClass: 'badge-success' },
    { id: 3, name: 'Usman Sheikh', email: 'usman@email.com', hostel: 'Paradise Inn', status: 'Missing Documents', statusClass: 'badge-error' },
  ]);

  const [complaints, setComplaints] = useState([
    { id: 1, name: 'Sarah Ahmed', time: '2 hours ago', tag: 'Safety', tagClass: 'badge-danger-light', title: 'Poor lighting in the common areas making it unsafe during night hours. Multiple residents have complained about this issue.', status: 'Pending', statusClass: 'badge-warning', category: 'Safety' },
    { id: 2, name: 'Fatima Khan', time: '5 hours ago', tag: 'Cleanliness', tagClass: 'badge-blue-light', title: 'Washroom facilities are not being cleaned regularly. This is causing hygiene issues for all residents.', status: 'In Progress', statusClass: 'badge-blue', category: 'Cleanliness' },
    { id: 3, name: 'Aisha Malik', time: '1 day ago', tag: 'Service', tagClass: 'badge-success-light', title: 'Front desk staff is very unresponsive and rude. Need better customer service training.', status: 'Resolved', statusClass: 'badge-success', category: 'Service' },
  ]);

  const [filterCategory, setFilterCategory] = useState('All Categories');
  const [filterStatus, setFilterStatus] = useState('All Status');

  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All Categories' || c.category === filterCategory;
    const matchesStatus = filterStatus === 'All Status' || c.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const filteredRegistrations = registrations.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.hostel.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApprove = (id) => {
    setRegistrations(registrations.filter(r => r.id !== id));
  };
  const handleReject = (id) => {
    setRegistrations(registrations.filter(r => r.id !== id));
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="flex items-center gap-2">
            <span className="brand-icon-box"><Shield size={20} color="white" /></span>
            <div className="brand-text">
              <span className="brand-name">SafeStayPK</span>
              <span className="brand-role">Admin Panel</span>
            </div>
          </div>
        </div>
        <nav className="sidebar-nav">
          <Link to="/admin-dashboard" className="nav-item active"><LayoutDashboard size={20}/> Dashboard</Link>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Users size={20}/> Users</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Building size={20}/> Hostels</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><AlertTriangle size={20}/> Complaints</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Bell size={20}/> SOS Alerts</a>
        </nav>
        <div className="sidebar-footer p-4 border-t border-gray-200 mt-auto">
          <button onClick={logout} className="nav-item text-error w-full bg-transparent flex items-center gap-2 p-3 font-semibold hover:bg-red-50 rounded-md">
             <LogOut size={20}/> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header bg-white border-b">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-gray-500">Admin Overview</p>
          </div>
          <div className="header-right flex items-center gap-6">
             <div className="search-bar">
               <Search size={18} className="text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search..." 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="outline-none"
               />
             </div>
             <button className="sos-alert-btn">
               <AlertTriangle size={16} /> 3 SOS Alerts
             </button>
             
             {/* Notification */}
             <div className="relative flex items-center justify-center w-8 h-8">
                <Bell size={24} className="text-gray-500 stroke-[1.5]"/>
                <span className="absolute top-0 -right-1 flex h-[18px] w-[18px] rounded-full bg-[#ef4444] text-white text-[11px] font-bold items-center justify-center shadow-sm border border-white">
                  3
                </span>
             </div>
             
             {/* Profile Badge */}
             <div className="flex items-center ml-2" style={{ gap: '12px' }}>
                <img 
                  src={`https://ui-avatars.com/api/?name=${(user?.name || 'Admin').replace(' ', '+')}&background=F97316&color=fff&size=48`} 
                  alt="Admin Avatar" 
                  className="w-12 h-12 rounded-full shadow-sm" 
                />
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <span style={{ color: '#0D183B', fontWeight: 'bold', fontSize: '17px', lineHeight: '1.2' }}>
                    {user?.name || 'Admin'}
                  </span>
                  <span style={{ color: '#6B7280', fontSize: '14px', marginTop: '4px' }}>
                    {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Administrator'}
                  </span>
                </div>
             </div>
          </div>
        </header>

        <div className="dashboard-content">
          {/* KPI Cards */}
          <div className="kpi-grid admin-kpis">
             <div className="kpi-card card">
               <div className="kpi-content">
                  <span className="kpi-label">Total Users</span>
                  <span className="kpi-value">2,847</span>
                  <span className="kpi-trend text-success">+12% from last month</span>
               </div>
               <div className="kpi-icon bg-blue-100 text-blue-600"><Users /></div>
             </div>
             <div className="kpi-card card">
               <div className="kpi-content">
                  <span className="kpi-label">Verified Hostels</span>
                  <span className="kpi-value">156</span>
                  <span className="kpi-trend text-success">+8% from last month</span>
               </div>
               <div className="kpi-icon bg-green-100 text-green-600"><Building /></div>
             </div>
             <div className="kpi-card card border-warning">
               <div className="kpi-content">
                  <span className="kpi-label">Complaints</span>
                  <span className="kpi-value text-warning">23</span>
                  <span className="kpi-trend text-warning-light">Pending review</span>
               </div>
               <div className="kpi-icon bg-warning-100 text-warning"><AlertTriangle /></div>
             </div>
             <div className="kpi-card card border-error">
               <div className="kpi-content">
                  <span className="kpi-label">SOS Alerts</span>
                  <span className="kpi-value text-error">3</span>
                  <span className="kpi-trend text-error-light">Requires immediate action</span>
               </div>
               <div className="kpi-icon bg-error-100 text-error"><Bell /></div>
             </div>
          </div>

          {/* Registration Verification */}
          <div className="card mt-6">
            <div className="card-header border-b pb-2">
              <h2 className="font-bold">Hostel Registration Verification</h2>
              <p className="text-sm text-gray-500">Review and approve pending hostel registrations</p>
            </div>
            <div className="data-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Owner</th>
                    <th>Hostel Name</th>
                    <th>Document Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegistrations.map((val) => (
                  <tr key={val.id}>
                    <td>
                      <div className="user-cell">
                        <img src={`https://ui-avatars.com/api/?name=${val.name.replace(' ', '+')}`} alt={val.name} className="avatar-sm" />
                        <div>
                          <div className="font-bold">{val.name}</div>
                          <div className="text-sm text-gray-500">{val.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{val.hostel}</td>
                    <td><span className={`badge ${val.statusClass}`}>{val.status}</span></td>
                    <td>
                      <div className="action-btns">
                        <button className="btn btn-success btn-sm" onClick={() => handleApprove(val.id)}>Approve</button>
                        <button className="btn btn-error btn-sm" onClick={() => handleReject(val.id)}>Reject</button>
                      </div>
                    </td>
                  </tr>
                  ))}
                  {filteredRegistrations.length === 0 && (
                     <tr><td colSpan="4" className="text-center py-4 text-gray-500">No registrations found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Complaints */}
          <div className="card mt-6">
            <div className="card-header border-b pb-2 flex justify-between items-center">
              <div>
                <h2 className="font-bold">Recent Complaints</h2>
                <p className="text-sm text-gray-500">Monitor and respond to user complaints</p>
              </div>
              <div className="flex gap-2">
                <select className="form-select text-sm" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                  <option>All Categories</option>
                  <option>Safety</option>
                  <option>Cleanliness</option>
                  <option>Service</option>
                </select>
                <select className="form-select text-sm" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                  <option>All Status</option>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>
            </div>
            <div className="complaints-list">
              {filteredComplaints.map((val) => (
               <div className="complaint-item" key={val.id}>
                 <div className="complaint-head">
                    <div className="user-cell">
                      <img src={`https://ui-avatars.com/api/?name=${val.name.replace(' ', '+')}`} alt={val.name} className="avatar-sm" />
                      <div>
                        <div className="font-bold">{val.name} <span className={`badge ${val.tagClass} ml-2`}>{val.tag}</span></div>
                        <div className="text-xs text-gray-500">{val.time}</div>
                      </div>
                    </div>
                    <span className={`badge ${val.statusClass}`}>{val.status}</span>
                 </div>
                 <p className="mt-2 text-sm">{val.title}</p>
               </div>
              ))}
              {filteredComplaints.length === 0 && (
                <div className="p-4 text-center text-gray-500">No complaints found.</div>
              )}
            </div>
          </div>

          <div className="text-center text-xs text-gray-500 mt-8 mb-4">
             © 2025 SafeStayPK. All rights reserved.
          </div>
        </div>
      </main>
    </div>
  );
}
