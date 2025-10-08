import React from 'react';


import './Dashboard.css';
import Sidebar from '../../../Components/Sidebar/Sidebar';
import Navbar from '../../../Components/Navbar/Navbar';
import DashboardCard from '../../../Components/DashboardCard/DashboardCard';

const Dashboard = () => {
  return (
    <div className="admin-panel">
      
      <div className="main-content">
        
        <div className="dashboard-grid">
          <DashboardCard title="Total Members" count={120} icon="👥" />
          <DashboardCard title="Active Trainers" count={8} icon="🏋️‍♂️" />
          <DashboardCard title="Appointments Today" count={15} icon="📅" />
          <DashboardCard title="Revenue This Week" count="₹42,000" icon="💰" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
