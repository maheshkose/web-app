import React, { useContext, useState } from 'react'
import "./EditProfile.css"
import App_Context from '../../Context/App_Context'
import { toast } from 'react-toastify';
const EditProfile = () => {
  const {editAdmindetails} = useContext(App_Context);
     const admin =  {
  "name": "Mahesh Sharma",
  "email": "mahesh@gymbeyondmuscles.com",
  "phone": "+91-9876543210",
  "role": "admin",
  "accessLevel": "full",
  "avatar": "/logo.png",
  "createdAt": "2024-11-15T10:30:00.000Z",
  "lastLogin": "2025-08-30T08:45:00.000Z",
  "preferences": {
    "language": "en",
    "theme": "dark",
    "notifications": true
  },
  "activityStats": {
    "membersManaged": 120,
    "mealsCreated": 45,
    "ordersProcessed": 310,
    "trainersOnboarded": 7
  }
}
  const [previewAvatar, setPreviewAvatar] = useState(admin.avatar);
  const [data, setData] = useState({
    name:admin.name,
    imgurl:null,
    phone:admin.phone,
    
  });
  const onChangeHandler = (e)=>{
      const {name,value} = e.target;
      setData({...data,[name]:value})
  }
  const imgChangeHandler = (e)=>{
    const file = e.target.files[0];
    setData({...data,imgurl:file});
    setPreviewAvatar(URL.createObjectURL(file));
  }
  const onSubmitHandler = async (e) => {
    e.preventDefault();
     const res = await editAdmindetails(data);
        if (res?.data?.success) {
          toast.success(res.data.message);
        }else{
          toast.error(res?.response?.data?.message)
        }
  }
  return (
    <div className='edit-profile-page'>
        
        <div className="form-container">
            <form  className="edit-profile-form" onSubmit={onSubmitHandler}>
                <div className="user-details">
                  <label htmlFor="avatar">
                    <div className="admin-avatar">
                        <img src={ previewAvatar ? previewAvatar: "/default-image.png"} alt="" />
                        <input type="file" id='avatar' onChange={imgChangeHandler} />
                    </div>
                    </label>
                    <div className="name-email-role">
                        <h1>
                          <input type="text" value={data.name} name='name' onChange={onChangeHandler}/></h1>
                        <p>{admin.email}</p>
                        <div>{admin.role}</div>
                    </div>
                </div>
                <div className="account-details">
                    <h2>Account Details</h2>
                    <hr />
                    <p className='phone'>
                      Phone: <input type="text" value={data.phone} name='phone' onChange={onChangeHandler} /> 
                    </p>
                    <p className='joined'> 
                      Joined:  {new Date(admin.createdAt).toLocaleDateString()}
                    </p>
                    <p className="access-level">
                      Access Level: <select name="access-level" id="" value={admin.accessLevel}>
                        <option value="Access-level" disabled>Access-level</option>
                        <option value="Full" >Full</option>
                         <option value="GymOnly" >GymOnly</option>
                          <option value="MealsOnly" >MealsOnly</option>
                        </select>
                    </p>
                </div>
                <button type='submit'>save changes</button>
            </form>
        </div>
        </div>
  )
}

export default EditProfile