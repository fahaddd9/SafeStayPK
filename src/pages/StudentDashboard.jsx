import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft, LayoutDashboard, Calendar, AlertTriangle, MessageSquare, User, Search, ChevronDown, CheckCircle, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/Student.css';

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [searchCity, setSearchCity] = useState('Select City');
  const [searchBudget, setSearchBudget] = useState('Select Budget');

  const hostels = [
    { id: 1, name: 'Blue Haven Hostel', location: 'Gulshan-e-Iqbal, Karachi', price: '12,000', city: 'Karachi', img: '/images/1.jpeg' },
    { id: 2, name: 'Safe Lodge', location: 'PECHS, Karachi', price: '15,000', city: 'Karachi', img: '/images/2.jpeg' },
    { id: 3, name: 'Royal Residence', location: 'Clifton, Karachi', price: '18,000', city: 'Karachi', img: '/images/3.jpeg' },
    { id: 4, name: 'Student Paradise', location: 'North Nazimabad, Karachi', price: '10,000', city: 'Karachi', img: '/images/4.jpeg' }
  ];

  const filteredHostels = hostels.filter(h => {
    const matchCity = searchCity === 'Select City' || h.city === searchCity;
    const matchBudget = searchBudget === 'Select Budget' || 
                        (searchBudget === 'Low' && parseInt(h.price.replace(',', '')) <= 12000) ||
                        (searchBudget === 'Medium' && parseInt(h.price.replace(',', '')) > 12000 && parseInt(h.price.replace(',', '')) <= 15000) ||
                        (searchBudget === 'High' && parseInt(h.price.replace(',', '')) > 15000);
    return matchCity && matchBudget;
  });

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="flex items-center gap-2">
            <span className="brand-icon-box"><Shield size={20} color="white" /></span>
            <div className="brand-text">
              <span className="brand-name">SafeStayPK</span>
              <span className="brand-role">Student Portal</span>
            </div>
          </div>
        </div>
        <nav className="sidebar-nav">
          <Link to="/student-dashboard" className="nav-item active"><LayoutDashboard size={20}/> Dashboard</Link>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><Calendar size={20}/> My Bookings</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><AlertTriangle size={20}/> SOS Alert</a>
          <a href="#" className="nav-item" onClick={e=>e.preventDefault()}><MessageSquare size={20}/> Complaint</a>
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
            <h1 className="text-2xl font-bold text-gray-900 mt-2">Student Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome back, find your perfect hostel</p>
          </div>
          <div className="header-right flex items-center gap-6">
             <button className="btn bg-red-500 text-white flex items-center gap-2 font-bold px-4 hover:bg-red-600 transition-colors">
               <AlertTriangle size={18} fill="currentColor"/> SOS
             </button>
             
             {/* Notification */}
             <div className="relative flex items-center justify-center w-8 h-8 ml-2">
                <Bell size={24} className="text-gray-500 stroke-[1.5]"/>
                <span className="absolute top-0 -right-1 flex h-[18px] w-[18px] rounded-full bg-[#ef4444] text-white text-[11px] font-bold items-center justify-center shadow-sm border border-white">
                  3
                </span>
             </div>             

             {/* Profile Badge */}
             <div className="flex items-center border-l pl-6" style={{ gap: '12px' }}>
                <img 
                  src={`https://ui-avatars.com/api/?name=${(user?.name || 'Student').replace(' ', '+')}&background=F97316&color=fff&size=48`} 
                  alt="Student Avatar" 
                  className="w-12 h-12 rounded-full shadow-sm" 
                />
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                  <span style={{ color: '#0D183B', fontWeight: 'bold', fontSize: '17px', lineHeight: '1.2' }}>
                    {user?.name || 'Student'}
                  </span>
                  <span style={{ color: '#6B7280', fontSize: '14px', marginTop: '4px' }}>
                    {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Student'}
                  </span>
                </div>
             </div>
          </div>
        </header>

        <div className="dashboard-content p-6">
          {/* Filter Panel */}
          <div className="card mb-6 p-5">
             <h2 className="font-bold text-lg mb-4">Find Your Perfect Hostel</h2>
             <div className="filter-strip flex gap-4 w-full">
               <div className="filter-group flex-1">
                 <label className="text-xs font-semibold text-gray-500 mb-1 block">City</label>
                 <div className="select-wrapper relative">
                    <select className="filter-select w-full appearance-none py-2 pl-2 pr-8 border rounded" value={searchCity} onChange={(e) => setSearchCity(e.target.value)}>
                      <option>Select City</option>
                      <option>Karachi</option>
                      <option>Lahore</option>
                      <option>Islamabad</option>
                    </select>
                    <ChevronDown size={16} className="text-gray-400 absolute right-3 top-3 pointer-events-none"/>
                 </div>
               </div>
               <div className="filter-group flex-1">
                 <label className="text-xs font-semibold text-gray-500 mb-1 block">Budget Range</label>
                 <div className="select-wrapper relative">
                    <select className="filter-select w-full appearance-none p-2 border rounded" value={searchBudget} onChange={(e) => setSearchBudget(e.target.value)}>
                      <option>Select Budget</option>
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                    <ChevronDown size={16} className="text-gray-400 absolute right-3 top-3 pointer-events-none"/>
                 </div>
               </div>
             </div>
          </div>

          <div className="student-grid flex gap-6">
             {/* Left Column: Listings */}
             <div className="main-listings flex-[2]">
                <h3 className="font-bold text-lg mb-4 text-gray-800">Verified Hostels</h3>
                <div className="hostel-grid grid grid-cols-2 gap-4">
                   {filteredHostels.map((h) => (
                   <div className="card overflow-hidden" key={h.id}>
                     <img src={h.img} alt={h.name} className="w-full h-40 object-cover" />
                     <div className="p-4">
                       <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-gray-900">{h.name}</h4>
                          <span className="badge bg-green-100 text-green-700 text-[10px] px-2 py-1">Verified</span>
                       </div>
                       <p className="text-xs text-gray-500 mb-3">{h.location}</p>
                       <div className="flex justify-between items-center mt-2">
                          <div className="text-blue-600 font-bold text-xl">Rs. {h.price}<span className="text-xs font-normal text-gray-500">/month</span></div>
                          <button className="btn btn-primary bg-blue-600 text-sm py-1.5 px-4 font-semibold">View Details</button>
                       </div>
                     </div>
                   </div>
                   ))}
                   {filteredHostels.length === 0 && (
                     <div className="col-span-2 text-center py-8 text-gray-500">No hostels found matching your filters.</div>
                   )}
                </div>
             </div>

             {/* Right Column: Recent Bookings */}
             <div className="side-panel flex-1">
                <div className="card p-5 bg-white">
                   <h3 className="font-bold text-lg mb-4 text-gray-800">Recent Bookings</h3>
                   
                   <div className="booking-card border rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800 text-sm">Blue Haven Hostel</h4>
                        <span className="badge bg-yellow-100 text-yellow-700 text-[10px]">Pending</span>
                      </div>
                      <p className="text-xs text-gray-500">Applied: Oct 15, 2024</p>
                      <p className="text-xs font-semibold text-blue-600 mt-1">Rs. 12,000/month</p>
                   </div>

                   <div className="booking-card border rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800 text-sm">Safe Lodge</h4>
                        <span className="badge bg-green-100 text-green-700 text-[10px]">Approved</span>
                      </div>
                      <p className="text-xs text-gray-500">Applied: Oct 10, 2024</p>
                      <p className="text-xs font-semibold text-blue-600 mt-1">Rs. 15,000/month</p>
                   </div>

                   <div className="booking-card border rounded-lg p-3 mb-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800 text-sm">Student Paradise</h4>
                        <span className="badge bg-yellow-100 text-yellow-700 text-[10px]">Pending</span>
                      </div>
                      <p className="text-xs text-gray-500">Applied: Oct 12, 2024</p>
                      <p className="text-xs font-semibold text-blue-600 mt-1">Rs. 10,000/month</p>
                   </div>

                   <button className="w-full text-center text-sm text-blue-600 font-semibold pt-2 border-t hover:underline">
                     View All Bookings
                   </button>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
