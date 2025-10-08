import React, { useContext } from "react";
import Login from "./Login";
import Register from "./Register";
import "../Style/Slider.css";
import App_context from "../../Context/App_context";


const Slider = () => {
    const { flag } = useContext(App_context);
  return (
    <>
      <div className="auth-slider">
        <div
          className={`slider-wrapper ${flag ? "show-login" : "show-register"}`}
        >
          <div className="slider-panel">
            <Login />
          </div>
          <div className="slider-panel">
            <Register />
          </div>
        </div>
      </div>
    </>
  );
};

export default Slider;
