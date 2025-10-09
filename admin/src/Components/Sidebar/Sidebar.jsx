import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import {
  FaUser,
  FaDumbbell,
  FaCalendarAlt,
  FaChartBar,
  FaCog,
} from "react-icons/fa";
import { FaBowlFood } from "react-icons/fa6";
import App_Context from "../../Context/App_Context";

const Sidebar = () => {
  const { currentState, setcurrentState } = useContext(App_Context);
  return (
    <aside className="sidebar">
      {currentState === "Gym" ? (
        <nav className="nav-links nav-links-gym">
          <NavLink to="/" activeClassName="active">
            <FaChartBar /> Dashboard
          </NavLink>
          <NavLink to="/admin/members">
            <FaUser /> Members
          </NavLink>
          <NavLink to="/admin/dietplans">
            <FaCog /> Dietplans
          </NavLink>
          <NavLink to="/admin/workoutplans">
            <FaCog /> WorkoutPlans
          </NavLink>
          <NavLink to="/admin/orders">
            <FaCog /> Orders
          </NavLink>
          <NavLink to="/admin/reports">
            <FaCog /> Reports
          </NavLink>

          <NavLink to="/admin/trainers">
            <FaDumbbell /> Trainers
          </NavLink>
          <NavLink to="/admin/appointments">
            <FaCalendarAlt /> Appointments
          </NavLink>
          <NavLink to="/admin/settings">
            <FaCog /> Settings
          </NavLink>
        </nav>
      ) : (
        <nav className="nav-links">
           <NavLink to="/" activeClassName="active">
            <FaChartBar /> Dashboard
          </NavLink>
          <NavLink to={'/meals/orders'}>
            <FaCog /> Orders
          </NavLink>
          <NavLink to={'/meals/add'}>
            <FaBowlFood/> Add food
          </NavLink>
          

        </nav>
      )}
    </aside>
  );
};

export default Sidebar;
