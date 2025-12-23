import React, { useContext, useState } from "react";
import App_context from "../../Context/App_context";
import "../Style/Login.css";
import { toast } from "react-toastify";

const Login = () => {
  const {
    register,
    login,
    isAuthenticated,
    setIsAuthenticated,
    flag,
    setflag,
    clientdetails
  } = useContext(App_context);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

   
      const response = await login({ email, password });
      console.log(response);

      if (response.data?.success) {
        toast.success(response?.data?.message);
        setSuccess("Login successful!");
        setEmail("");
        setPassword("");
        await clientdetails();
      }else{
        toast.error(response?.response?.data?.message || "Loggin failed")
      }
   
  };

  return (
    <>
    <div className="login">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="form">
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
          Login
        </button>
        <div className="register-redirect">
          Does not Have an account
          <p
            className="go-to-register"
            onClick={() => {
              setflag(false);
            }}
          >
            Register
          </p>{" "}
        </div>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
      </form>
      </div>
    </>
  );
};

export default Login;
