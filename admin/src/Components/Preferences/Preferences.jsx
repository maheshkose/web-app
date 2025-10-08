import React, { useContext, useEffect, useState } from "react";
import "./Preferences.css";
import App_Context from "../../Context/App_Context";
import {toast} from "react-toastify"
const Preferences = () => {
  const { admin,editAdminPreferences } = useContext(App_Context);
  const preferences = admin.preferences;
  const [data, setData] = useState({
    language: preferences.language,
    theme: preferences.theme,
    notifications: preferences.notifications,
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };
  const changePreferencesHandler =async () => {
    const res = await editAdminPreferences(data);
    if (res?.data?.success) {
      toast.success(res.data.message);
    }else{
      toast.error(res?.response?.data?.message)
    }
  } 
  useEffect(() => {
    console.log(data);
    changePreferencesHandler();
    
  }, [data])
  
  return (
    <div className="admin-preferences">
      <h2>Preferences</h2>
      <hr />
      <form className="preferences-form">
        <div className="preference-item">
          <label>Language:</label>
          <select
            className="language"
            name="language"
            onChange={onChangeHandler}
            value={data.language}
          >
            <option value="En">English</option>
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
            {/* {preferences.language === "En" ? "English" : preferences.language} */}
          </select>
        </div>
        <div className="preference-item">
          <label>Theme:</label>
            {/* <input type="checkbox" name="theme" value={data.theme} onChange={(e)=>{setData({...data,theme:!data.theme})}} /> */}
             <select
            className="theme"
            name="theme"
            onChange={onChangeHandler}
            value={data.theme}
          >
            <option value="Dark">Dark</option>
            <option value="Light">Light</option>
            
           
          </select>
        </div>
        <div className="preference-item">
          <label>Notifications:</label>
          <input type="checkbox" name="notifications" value={data.notifications} onChange={(e)=>{setData({...data,notifications:!data.notifications})}} />
          
        </div>
      </form>
    </div>
  );
};

export default Preferences;
