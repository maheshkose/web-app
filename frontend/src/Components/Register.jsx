import React, { useContext, useState } from "react";
import App_context from "../../Context/App_context";
import "../Style/Register.css";
import { toast } from "react-toastify";
import Login from "./Login";

const Register = () => {
  const { register, login,flag, setflag } = useContext(App_context);
  
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }

    
      const response = await register({ name, email, password });
      console.log(response);

      
      if (response?.data?.success) {
        toast.success(response?.data?.message);
        setSuccess("Registration successful!");
        setName("");
        setEmail("");
        setPassword("");
        setflag(true);
      }else{
        toast.error(response?.data?.message || "Registration failed.");
        setError(response?.data?.message || "Registration failed.");
      }
     
  };

  return (
    <>
       <div className="register">
            <h2>Register</h2>
            <form onSubmit={handleSubmit} className="form">
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password:</label>
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button type="submit" className="btn">
                Register
              </button>
               <div>Already Have an account <p  className="go-to-login" onClick={()=>{setflag(true)}}>Login</p> </div>

              {error && <p className="error">{error}</p>}
              {success && <p className="success">{success}</p>}
            </form>
          </div>
    </>
  );
};

export default Register;
