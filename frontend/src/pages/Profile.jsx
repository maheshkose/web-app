import React, { useContext, useState } from "react";
import Register from "../Components/Register";
import Login from "../Components/Login";
import App_context from "../../Context/App_context";
import Profile_Navbar from "../Components/Profile_Navbar";
import "../Style/Profile.css";
import ClientProfile from "../Components/Client_profile";
import Slider from "../Components/Slider";

const Profile = () => {
  const { isAuthenticated, setIsAuthenticated ,showProfileMenu, setShowProfileMenu } = useContext(App_context);
   
  return (
    <>
      {isAuthenticated ? (
        <div className="profile-container-p" onClick={()=>{showProfileMenu ? setShowProfileMenu(false):""}}>
          <div className="profile-nav grid-items">
            <Profile_Navbar />
          </div>
          <div className="profile-info grid-items">
            <ClientProfile />
          </div>
        </div>
      ) : (
        <Slider />
      )}
    </>
  );
};

export default Profile;
