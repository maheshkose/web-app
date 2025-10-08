import React, { useContext } from 'react'
import { NavLink } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { MdFoodBank } from "react-icons/md";

import { FaBorderStyle } from "react-icons/fa";
import './Navbar.css'
import App_Context from '../../Context/App_Context';
const Navbar = () => {
  const { currentState, setcurrentState } = useContext(App_Context);
  return (
    <>
    <nav className='navbar'>
  <div className="home nav-item">
    <NavLink to={'/'} onClick={()=>{setcurrentState("Gym")}} activeClassName="active">
      <img src="/logo.png" alt="" />
      <span className="tooltip">Home</span>
    </NavLink>
  </div>
  <div className="meals nav-item">
    <NavLink to={'/meals/list'} onClick={()=>{setcurrentState("Meal")}}>
      <MdFoodBank />
      <span className="tooltip">Meal</span>
    </NavLink>
 </div>
 <div className="profile nav-item">
    <NavLink to={'/profile'}>
      <CgProfile />
      <span className="tooltip">Profile</span>
    </NavLink>
  </div>
</nav>

    
    </>
  )
}

export default Navbar