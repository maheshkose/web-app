import React from "react";
import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";

import App_Routes from "./Routes/App_Routes";
import Sidebar from "./Components/Sidebar/Sidebar";
import { ToastContainer,Bounce } from "react-toastify";
import Spinner from "./Spinner/Spinner";
const App = () => {
  return (
    <div>
      <Router>
        
        <Spinner/>
        <div className="app-page">
          <div className="navbar-component">
            <Navbar />
          </div>
          <div className="sidebar-component">
            <Sidebar />
          </div>
          <div className="app-component">
            <App_Routes />
          </div>
        </div>
        
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
      </Router>
    </div>
  );
};

export default App;
