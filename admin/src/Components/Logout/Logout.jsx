import React, { use, useContext } from 'react'
import './Logout.css';
import { useNavigate } from 'react-router-dom';
import App_Context from '../../Context/App_Context';
import { toast } from 'react-toastify';

const Logout = () => {
 
   const {logout} = useContext(App_Context);
  const navigate = useNavigate();
  const handleLogout = async () => {
    const res = await logout();
      if (res?.data?.success) {
        toast.success(res.data.message);
        navigate('/profile');
      }else{
       
        toast.error(res.response?.data?.message)
      }
  }
  return (
   <div className='popUp-container'>
  <div className="logout-pop-up">
    <div className="logout-header">
      <h2>Are you sure you want to logout?</h2>
      
    </div>
    <div className="logout-actions">
      <button className="confirm-btn" onClick={handleLogout}>Yes</button>
      <button className="cancel-btn" onClick={() => navigate('/profile')}>No</button>
    </div>
  </div>
</div>

  )
}

export default Logout