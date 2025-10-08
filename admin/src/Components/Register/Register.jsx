import React, { useContext, useState } from 'react'
import './Register.css'
import '../Login/Login.css'
import { useNavigate } from 'react-router-dom';
import App_Context from '../../Context/App_Context';
import { toast } from 'react-toastify';
const Register = () => {
  const navigate = useNavigate();
   const {register} = useContext(App_Context);
    const [error, setError] = useState("")
  const [data, setData] = useState({
    name:"",
    email:"",
    password:""
  });

  const onChangeHandler = (e)=>{
    const {name,value} = e.target;
    setData({...data,[name]:value});
  }
    const registerHandler = async (e) => {
      e.preventDefault();
      const res = await register(data);
      if (res?.data?.success) {
        toast.success(res.data.message);
        navigate('/profile');
      }else{
        setError(res.response?.data?.message);
        toast.error(res.response?.data?.message)
      }
    }
  return (
    <div className='popUp-container'>
  <div className="login-pop-up">
    <div className="head">
      <h2>Register</h2>
      <p onClick={() => navigate('/profile')}>X</p>
    </div>
    <form className='login-form' onSubmit={registerHandler}>
      <label htmlFor='name'>
        <input
          type="text"
          name='name'
          value={data.name}
          onChange={onChangeHandler}
          placeholder='Name'
          required
        />
      </label>
      <label htmlFor='email'>
        <input
          type="email"
          name='email'
          value={data.email}
          onChange={onChangeHandler}
          placeholder='Email'
          required
        />
      </label>
      <label htmlFor='password'>
        <input
          type="password"
          name='password'
          value={data.password}
          onChange={onChangeHandler}
          placeholder='Password'
          required
        />
      </label>
      <p className="error">{error}</p>
      <button type="submit" className="login-btn" >Register</button>
    </form>
  </div>
</div>

  )
}

export default Register