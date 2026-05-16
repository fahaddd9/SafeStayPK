import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft, LayoutDashboard, Plus, Building, Calendar, User, Bell, Edit, Trash2, LogOut, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Owner.css';

export default function OwnerDashboard() {
  const { user, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  
  const [hostels, setHostels] = useState([
    { id: 1, name: 'Green Valley Hostel', city: 'Lahore', rent: 'PKR 8,000/month', status: 'Active', statusClass: 'badge-success bg-green-100 text-green-700', img: '/images/5.jpeg' },
    { id: 2, name: 'City Center Hostel', city: 'Karachi', rent: 'PKR 12,000/month', status: 'Pending', statusClass: 'badge-warning bg-orange-100 text-orange-600', img: '/images/6.jpeg' },
    { id: 3, name: 'Capital Heights Hostel', city: 'Islamabad', rent: 'PKR 15,000/month', status: 'Active', statusClass: 'badge-success bg-green-100 text-green-700', img: '/images/8.jpeg' }
  ]);

  const filteredHostels = hostels.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddHostel = () => {
    const newHostel = {
      id: Date.now(),
      name: 'New Temporary Hostel',
      city: 'Unknown City',
      rent: 'PKR 10,000/month',
      status: 'Pending',
      statusClass: 'badge-warning bg-orange-100 text-orange-600',
      img: 'CCCCCC'
    };
    setHostels([...hostels, newHostel]);
  };

  const handleDelete = (id) => {
    setHostels(hostels.filter(h => h.id !== id));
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
              <span className="brand-role">Owner Dashboard</span>
            </div>
          </div>
        </div>
        <nav className="sidebar-nav">
          <Link to="/owner-dashboard" className="nav-item active"><LayoutDashboard size={20}/> Dashboard</Link>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Plus size={20}/> Add Hostel</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Building size={20}/> Manage Hostels</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Calendar size={20}/> Bookings</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><User size={20}/> Profile</a>
        </nav>
        <div className="sidebar-footer p-4 border-t border-gray-200 mt-auto">
          <button onClick={logout} className="nav-item text-error w-full bg-transparent flex items-center gap-2 p-3 font-semibold hover:bg-red-50 rounded-md">
             <LogOut size={20}/> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header bg-white border-b pb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mt-2">Dashboard Overview</h1>
            <p className="text-sm text-gray-500">Welcome back, manage your hostels efficiently</p>
          </div>
          <div className="header-right flex items-center gap-6">
             <div className="search-bar">
               <Search size={18} className="text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search hostels..." 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="outline-none"
               />
             </div>
             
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
                  src={`https://ui-avatars.com/api/?name=${(user?.name || 'Owner').replace(' ', '+')}&background=F97316&color=fff&size=48`} 
                  alt="Owner Avatar" 
                  className="w-12 h-12 rounded-full shadow-sm" 
                />
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <span style={{ color: '#0D183B', fontWeight: 'bold', fontSize: '17px', lineHeight: '1.2' }}>
                    {user?.name || 'Owner'}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6B7280', fontSize: '14px', marginTop: '4px' }}>
                    {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Hostel Owner'}
                    <span style={{ fontSize: '12px', color: '#9CA3AF' }}>▼</span>
                  </span>
                </div>
             </div>
          </div>
        </header>

        <div className="dashboard-content bg-gray-50">
          {/* KPI Cards */}
          <div className="kpi-grid mb-6">
             <div className="kpi-card card">
               <div className="kpi-content">
                  <span className="kpi-label">Total Hostels</span>
                  <span className="kpi-value text-3xl">12</span>
                  <span className="kpi-trend text-success text-sm flex items-center"><span className="text-lg leading-none mr-1">↑</span>+2 this month</span>
               </div>
               <div className="kpi-icon bg-blue-100 text-blue-600 rounded-lg"><Building /></div>
             </div>
             <div className="kpi-card card">
               <div className="kpi-content">
                  <span className="kpi-label">Pending Approvals</span>
                  <span className="kpi-value text-3xl">3</span>
                  <span className="kpi-trend text-orange-500 text-sm flex items-center"><span className="mr-1">🕒</span>Awaiting review</span>
               </div>
               <div className="kpi-icon bg-orange-100 text-orange-500 rounded-lg">⌛</div>
             </div>
             <div className="kpi-card card">
               <div className="kpi-content">
                  <span className="kpi-label">Active Bookings</span>
                  <span className="kpi-value text-3xl">47</span>
                  <span className="kpi-trend text-success text-sm flex items-center"><span className="text-lg leading-none mr-1">↑</span>+8 this week</span>
               </div>
               <div className="kpi-icon bg-green-100 text-green-600 rounded-lg"><Calendar /></div>
             </div>
          </div>

          {/* Your Hostels Table */}
          <div className="card">
            <div className="card-header p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold">Your Hostels</h2>
              <button className="btn btn-primary bg-blue-700 font-medium" onClick={handleAddHostel}>
                 + Add New Hostel
              </button>
            </div>
            <div className="data-table-wrapper">
              <table className="data-table owner-table">
                <thead>
                  <tr className="text-gray-400 font-medium text-sm">
                    <th>Image</th>
                    <th>Name</th>
                    <th>City</th>
                    <th>Rent</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {filteredHostels.map((h) => (
                  <tr key={h.id}>
                    <td>
                      <img src={h.img} alt={h.name} className="hostel-img object-cover w-[100px] h-[80px] rounded-md" />
                    </td>
                    <td className="font-semibold">{h.name}</td>
                    <td className="text-gray-500">{h.city}</td>
                    <td className="font-medium text-gray-700">{h.rent}</td>
                    <td><span className={`badge ${h.statusClass} px-3 py-1`}>{h.status}</span></td>
                    <td>
                      <div className="action-btns">
                        <button className="text-blue-600 hover:text-blue-800"><Edit size={18}/></button>
                        <button className="text-red-500 hover:text-red-700 ml-2" onClick={() => handleDelete(h.id)}><Trash2 size={18}/></button>
                      </div>
                    </td>
                  </tr>
                  ))}
                  {filteredHostels.length === 0 && (
                    <tr><td colSpan="6" className="text-center py-4 text-gray-500">No hostels found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center text-sm text-gray-400 mt-8">
             © 2025 SafeStayPK. All rights reserved.
          </div>
        </div>
      </main>
    </div>
  );
}
