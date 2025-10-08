import React from 'react'
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { MdFoodBank } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { TiHome } from "react-icons/ti";
import '../Style/Navbar.css'
import { LuPackageCheck } from "react-icons/lu";
const Navbar = () => {
  return (
    <>
    <div className="logo-image">
      <img src="/images/logo.png" alt="" />
    </div>
      
    <nav>
<div className="home nav-item">
    <Link to={'/'}>
     <TiHome />
      <span className="nav-tooltip">Home</span>
    </Link>
  </div>
  <div className="meals nav-item">
    <Link to={'/meals'}>
      <MdFoodBank />
      <span className="nav-tooltip">Meals</span>
    </Link>
  </div>
  <div className="profile nav-item">
    <Link to={'/cart'}>
      <FaShoppingCart />
      <span className="nav-tooltip">Cart</span>
    </Link>
  </div>
    <div className="profile nav-item">
    <Link to={'/orders'}>
      <LuPackageCheck />
      <span className="nav-tooltip">orders</span>
    </Link>
  </div>
  <div className="profile nav-item">
    <Link to={'/profile'}>
      <CgProfile />
      <span className="nav-tooltip">Profile</span>
    </Link>
  </div>
</nav>

    
    </>
  )
}

export default Navbar