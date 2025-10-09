import React, { useContext, useEffect } from "react";
import "../Style/ClientProfile.css"; // Or use styled-components / Tailwind
import App_context from "../../Context/App_context";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ProgressTracker from "./ClientPofile/ProgressTracker";
import FitnessGoals from "./ClientPofile/FitnessGoals";
import  MealPlan  from "./ClientPofile/MealPlan";
import Appointments from "./ClientPofile/Appointments";
import Personal_info from "./ClientPofile/Personal_info";

const ClientProfile = () => {
  const { client, navNum, setnavNum,showProfileMenu, setShowProfileMenu } = useContext(App_context);
  console.log('setShowProfileMenu',showProfileMenu);
  

  // useEffect(() => {
  //   console.log(navNum);
    
  // }, [navNum])
  
  return (
    <div className="profile-container profile-container-info">
      {/* Header */}
      <div className="profile-header">
        <img
          src={client.avatarUrl || "/default-avatar.png"}
          alt="Profile"
          className="profile-avatar"
        />
        <div>
          <h2>{client.name}</h2>
          <p className="goal-tagline">Goal: {client.goal}</p>
        </div>
        <button className="edit-btn">Edit Profile</button>
      </div>


      <div className="profileSection">
        {navNum === 1 && <Personal_info client={client} />}
        {navNum === 2 && <MealPlan client={client} />}
        {navNum === 3 && <FitnessGoals client={client} />}
        {navNum === 4 && <ProgressTracker client={client} />}
        {navNum === 5 && <Appointments client={client} />}
      </div>

      {/* Motivational Feed */}
      <div className="profile-section">
        <h3>Motivational Feed</h3>
        <ul className="feed-list">
          {client.feed.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
        <button className="explore-btn" onClick={()=>{setShowProfileMenu(true);console.log("cllicked");
        }}>Explore More</button>
      </div>
    </div>
  );
};

export default ClientProfile;
