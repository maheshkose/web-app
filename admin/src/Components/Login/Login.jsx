import React, { useContext, useState } from 'react'
import './Login.css'
import { useNavigate, useSearchParams } from 'react-router-dom'
import App_Context from '../../Context/App_Context'
import { toast } from 'react-toastify'
const Login = () => {
   const {login} = useContext(App_Context);
    const [error, setError] = useState("")
 
  const navigate = useNavigate();
  const [data, setData] = useState({
    email:"",
    password:""
  });

  const onChangeHandler = (e)=>{
    const {name,value} = e.target;
    setData({...data,[name]:value});
  }
  const loginHandler = async (e) => {
    console.log("login begais")
    e.preventDefault();
    const res = await login(data);
    if (res?.data?.success) {
      toast.success(res.data.message);
      navigate('/profile');
    }else{
      toast.error(res.response?.data?.message);
      setError(res.response?.data?.message)
    }
    console.log("end");
    
  }

  return (
    <div className='popUp-container'>
        <div className="login-pop-up">
          <div className="head">
            <h2>Login</h2>
            <p onClick={()=>{navigate('/profile')}}>X</p>
          </div>
            <form className='login-form' onSubmit={loginHandler} >
              <label htmlFor='email'>
                <input type="email" name='email' value={data.email} onChange={onChangeHandler}  placeholder='email' required/>
              </label>
              <label htmlFor='password'>
                <input type="password" name='password' value={data.password} onChange={onChangeHandler} placeholder='password' required />
              </label>
              <p className="error">{error}</p>
              <button type='submit' className="login-btn" >Login</button>
              
              
            </form>
        </div>
    </div>
  )
}

export default Login