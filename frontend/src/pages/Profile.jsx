import React, { useContext } from "react";
import Register from "../Components/Register";
import Login from "../Components/Login";
import App_context from "../../Context/App_context";
import Profile_Navbar from "../Components/Profile_Navbar";
import "../Style/Profile.css";
import ClientProfile from "../Components/Client_profile";
import Slider from "../Components/Slider";

const Profile = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(App_context);
  return (
    <>
      {isAuthenticated ? (
        <div className="profile-container">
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
