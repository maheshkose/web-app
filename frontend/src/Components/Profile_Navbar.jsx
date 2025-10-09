import React, { useContext, useEffect, useState } from "react";
import { RiLogoutCircleLine } from "react-icons/ri";
import { GiMeal } from "react-icons/gi";
import { Link } from "react-router-dom";
import { IoFitness } from "react-icons/io5";
import { FaDumbbell } from "react-icons/fa6";
import { RiWhatsappLine } from "react-icons/ri";
import { MdPersonalInjury } from "react-icons/md";
import { TiHome } from "react-icons/ti";
import "../Style/Profile_Navbar.css";
import App_context from "../../Context/App_context";
import { toast } from "react-toastify";

const Profile_Navbar = () => {
  const { navNum, setnavNum, logout, isAuthenticated, setIsAuthenticated,showProfileMenu, setShowProfileMenu } =
    useContext(App_context);

  // useEffect(() => {
  //     console.log(navNum);

  //   }, [navNum])

  const handleLogout = async () => {
    const resulte = await logout();
    if (resulte?.data?.success) {
      toast.success(resulte?.data?.message);
      setIsAuthenticated(false);
    } else {
      toast.error(resulte?.response?.data?.message);
    }
  };
  return (
    <>
      {showProfileMenu ? (
        <nav className="pro-nav">
          <div className="home nav-item" onClick={() => {setnavNum(0);setShowProfileMenu(false)}}>
            <Link to={"/"}>
              <TiHome />
              <span className="tool">Home</span>
            </Link>
          </div>

          <div className="meals nav-item" onClick={() =>{ setnavNum(1);setShowProfileMenu(false)}}>
            <MdPersonalInjury />
            <span className="tool">Personal Info</span>
            <span className="tooltip">Personal Info</span>
          </div>
          <div className="meals nav-item" onClick={() => {setnavNum(2);setShowProfileMenu(false)}}>
            <GiMeal />
            <span className="tool">Meal Plan</span>
            <span className="tooltip">Meal Plan</span>
          </div>
          <div className="meals nav-item" onClick={() => {setnavNum(3);setShowProfileMenu(false)}}>
            <IoFitness />
            <span className="tool">Fitness Goals</span>
            <span className="tooltip">Fitness Goals</span>
          </div>
          <div className="meals nav-item" onClick={() => {setnavNum(4);setShowProfileMenu(false)}}>
            <FaDumbbell />
            <span className="tool">Progress</span>
            <span className="tooltip">Progress</span>
          </div>
        {/* <div className="meals nav-item" onClick={() =>{ setnavNum(5);setShowProfileMenu(!showProfileMenu)}}>
            <RiWhatsappLine />
            <span className="tool">Appointment</span>
            <span className="tooltip">Appointment</span>
          </div> */}
          <div className="profile nav-item" onClick={handleLogout}>
            <RiLogoutCircleLine />
            <span className="tool">LogOut</span>
            <span className="tooltip">LogOut</span>
          </div>
        </nav>
      ) : (
        <></>
      )}
    </>
  );
};

export default Profile_Navbar;
