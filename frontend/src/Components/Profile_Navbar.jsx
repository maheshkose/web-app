import React, { useContext, useEffect } from 'react'
import { RiLogoutCircleLine } from "react-icons/ri";
import { GiMeal } from "react-icons/gi";
import { Link } from 'react-router-dom';
import { IoFitness } from "react-icons/io5";
import { FaDumbbell } from "react-icons/fa6";
import { RiWhatsappLine } from "react-icons/ri";
import { MdPersonalInjury } from "react-icons/md";
import '../Style/Profile_Navbar.css'
import App_context from '../../Context/App_context';
import { toast } from 'react-toastify';


const Profile_Navbar = () => {
  const {navNum, setnavNum,logout,isAuthenticated, setIsAuthenticated} = useContext(App_context);
  // useEffect(() => {
  //     console.log(navNum);
      
  //   }, [navNum])
    
  const handleLogout = async () => {
      const resulte = await logout();
      if (resulte?.data?.success) {
          toast.success(resulte?.data?.message);
          setIsAuthenticated(false);
      }else{
          toast.error(resulte?.response?.data?.message);
      }
  }
  return (
    <>
    <nav className='pro-nav'>
  <div className="home nav-item" onClick={()=>setnavNum(0)}>
    <Link to={'/'}>
      <img src="../public/images/logo.png" alt="" />
      <span className='tool'>Home</span>
    </Link>
  </div>

    <div className="meals nav-item" onClick={()=>setnavNum(1)}>
    
      <MdPersonalInjury /> 
      <span className='tool'>Personal Info</span>
      <span  className="tooltip">Personal Info</span>
   
  </div>
  <div className="meals nav-item" onClick={()=>setnavNum(2)}>
    
      <GiMeal/> 
      <span className='tool'>Meal Plan</span>
      <span  className="tooltip">Meal Plan</span>
   
  </div>
  <div className="meals nav-item" onClick={()=>setnavNum(3)}>
   
      <IoFitness/>
      <span className='tool' >Fitness Goals</span>
      <span className="tooltip">Fitness Goals</span>
  
  </div>
   <div className="meals nav-item" onClick={()=>setnavNum(4)}>
    
     <FaDumbbell/>
      <span className='tool' >Progress</span>
      <span className="tooltip">Progress</span>
    
  </div>
   <div className="meals nav-item" onClick={()=>setnavNum(5)}>
 
      <RiWhatsappLine/>
      <span className='tool' >Appointment</span>
      <span className="tooltip">Appointment</span>
    
  </div>
  <div className="profile nav-item" onClick={handleLogout}>
   
      <RiLogoutCircleLine/>
      <span className='tool'>LogOut</span>
      <span className="tooltip">LogOut</span>
    
  </div>
</nav>

    
    </>
  )
}

export default Profile_Navbar