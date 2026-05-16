import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft, LayoutDashboard, CheckCircle, Clock, User, Bell, Check, X, Search, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Guardian.css';

export default function GuardianDashboard() {
  const { user, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const [requests, setRequests] = useState([
    { id: 1, name: 'Fatima Ali', studentId: '2023001', hostelName: 'Green Valley Hostel', room: 'Room 204', date: 'Oct 25, 2024', status: 'Pending' },
    { id: 2, name: 'Hassan Ahmed', studentId: '2023002', hostelName: 'City Center Hostel', room: 'Room 301', date: 'Oct 24, 2024', status: 'Pending' },
    { id: 3, name: 'Aisha Khan', studentId: '2023003', hostelName: 'Capital Heights Hostel', room: 'Room 101', date: 'Oct 23, 2024', status: 'Pending' },
  ]);

  const [stats, setStats] = useState({
    approved: 24,
    rejected: 3
  });

  const filteredRequests = requests.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.hostelName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApprove = (id) => {
    setRequests(requests.filter(r => r.id !== id));
    setStats(prev => ({ ...prev, approved: prev.approved + 1 }));
  };
  const handleReject = (id) => {
    setRequests(requests.filter(r => r.id !== id));
    setStats(prev => ({ ...prev, rejected: prev.rejected + 1 }));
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
              <span className="brand-role">Guardian Portal</span>
            </div>
          </div>
        </div>
        <nav className="sidebar-nav">
          <Link to="/guardian-dashboard" className="nav-item active"><LayoutDashboard size={20}/> Dashboard</Link>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><CheckCircle size={20}/> Approvals</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Clock size={20}/> History</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><User size={20}/> Profile</a>
        </nav>
        <div className="sidebar-footer p-4 border-t border-gray-200 mt-auto">
          <button onClick={logout} className="nav-item text-error w-full bg-transparent flex items-center gap-2 p-3 font-semibold hover:bg-red-50 rounded-md">
             <LogOut size={20}/> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main bg-gray-50">
        <header className="dashboard-header border-b pb-4 bg-white flex justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mt-2">Guardian Dashboard</h1>
            <p className="text-sm text-gray-500">Manage student booking requests</p>
          </div>
          <div className="header-right flex items-center gap-6">
             <div className="search-bar">
               <Search size={18} className="text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search student or hostel..." 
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
             
             {/* Profile Badge matching screenshot */}
             <div className="flex items-center ml-2" style={{ gap: '12px' }}>
                <img 
                  src={`https://ui-avatars.com/api/?name=${(user?.name || 'Guardian').replace(' ', '+')}&background=F97316&color=fff&size=48`} 
                  alt="Guardian Avatar" 
                  className="w-12 h-12 rounded-full shadow-sm" 
                />
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <span style={{ color: '#0D183B', fontWeight: 'bold', fontSize: '17px', lineHeight: '1.2' }}>
                    {user?.name || 'Guardian'}
                  </span>
                  <span style={{ color: '#6B7280', fontSize: '14px', marginTop: '4px' }}>
                    {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Guardian'}
                  </span>
                </div>
             </div>
          </div>
        </header>

        <div className="dashboard-content p-6">
          {/* Pending Requests Table */}
          <div className="card mb-6">
            <div className="card-header border-b pb-2">
              <h2 className="font-bold text-lg text-gray-800">Pending Booking Requests</h2>
              <p className="text-sm text-gray-500">Review and approve student accommodation requests</p>
            </div>
            <div className="data-table-wrapper">
              <table className="data-table guardian-table w-full">
                <thead>
                  <tr className="text-gray-400 font-medium text-xs bg-gray-50 uppercase">
                    <th>Student Name</th>
                    <th>Hostel Name</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white text-sm">
                  {filteredRequests.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <div className="user-cell">
                        <img src={`https://ui-avatars.com/api/?name=${r.name.replace(' ', '+')}`} alt={r.name} className="avatar-sm" />
                        <div>
                          <div className="font-bold text-gray-800">{r.name}</div>
                          <div className="text-xs text-gray-500">Student ID: {r.studentId}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                       <div className="text-gray-800 font-medium">{r.hostelName}</div>
                       <div className="text-xs text-gray-500">{r.room}</div>
                    </td>
                    <td className="text-gray-600">{r.date}</td>
                    <td><span className="badge bg-yellow-100 text-yellow-700 text-[10px] px-3 py-1">{r.status}</span></td>
                    <td>
                       <div className="flex gap-2">
                         <button className="btn btn-primary bg-blue-700 hover:bg-blue-800 text-xs px-4 h-8 gap-1" onClick={() => handleApprove(r.id)}><Check size={14}/> Approve</button>
                         <button className="btn bg-red-100 text-red-600 hover:bg-red-200 text-xs px-4 h-8 gap-1 border border-red-200" onClick={() => handleReject(r.id)}><X size={14}/> Reject</button>
                       </div>
                    </td>
                  </tr>
                  ))}
                  {filteredRequests.length === 0 && (
                    <tr><td colSpan="5" className="text-center py-4 text-gray-500">No requests found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* KPIs Section */}
          <div className="grid grid-cols-3 gap-6">
             <div className="card p-5 flex justify-between items-center rounded-xl bg-white border border-gray-100 shadow-sm">
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Approved Requests</h3>
                  <div className="text-3xl font-bold text-green-600 my-1">{stats.approved}</div>
                  <span className="text-xs text-gray-400">Total approved</span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-500">
                  <CheckCircle size={20}/>
                </div>
             </div>

             <div className="card p-5 flex justify-between items-center rounded-xl bg-white border border-gray-100 shadow-sm">
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Rejected Requests</h3>
                  <div className="text-3xl font-bold text-red-600 my-1">{stats.rejected}</div>
                  <span className="text-xs text-gray-400">Total rejected</span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center text-red-500">
                  <X size={20}/>
                </div>
             </div>

             <div className="card p-5 flex justify-between items-center rounded-xl bg-white border border-gray-100 shadow-sm">
                <div>
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Pending Requests</h3>
                  <div className="text-3xl font-bold text-yellow-600 my-1">{requests.length}</div>
                  <span className="text-xs text-gray-400">Awaiting review</span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-500">
                  <Clock size={20}/>
                </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}
