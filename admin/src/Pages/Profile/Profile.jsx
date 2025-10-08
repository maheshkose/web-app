import React, { useContext, useState } from 'react';
import './Profile.css';
import { useNavigate } from 'react-router-dom';
import App_Context from '../../Context/App_Context';

const Profile = () => {
  const {admin} = useContext(App_Context)


  const navigate = useNavigate();

  return (
    <div className="admin-profile-container">
      <div className="profile-header">
        <img
          src={admin.avatar || '/default-image.png'}
          alt="Admin Avatar"
          className="profile-avatar"
        />
        <div className="profile-info">
          <h2>{admin.name}</h2>
          <p>{admin.email}</p>
          <span className="role-badge">{admin.role}</span>
        </div>
      </div>

      <div className="profile-details">
        <h3>Account Details</h3>
        <ul>
          <li><strong>Phone:</strong> {admin.phone || 'Not Provided'}</li>
          <li><strong>Joined:</strong> {new Date(admin.createdAt).toLocaleDateString()}</li>
          <li><strong>Access Level:</strong> {admin.accessLevel}</li>
        </ul>

        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button onClick={() => navigate('/profile/edit-profile')}>Edit Profile</button>
          {/* <button onClick={() => navigate('/profile/activity-logs')}>Activity Logs</button> */}
          <button onClick={() => navigate('/profile/preferences')}>Preferences</button>
        </div>

        <h3>Authentication</h3>
        <div className="auth-buttons">
          <button onClick={() => navigate('/login')}>Login</button>
          <button onClick={() => navigate('/register')}>Register</button>
          <button onClick={()=> navigate('/logout')}>Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
