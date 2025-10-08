import React from "react";

const MealsNavBar = () => {
  return (
    <>
      <nav>
        <div className="home nav-item">
          <Link to={"/"}>
            <img src="" alt="" />
            <span className="tooltip">Home</span>
          </Link>
        </div>
        <div className="meals nav-item">
          <Link to={"/meals"}>
            <MdFoodBank />
            <span className="tooltip">Meals</span>
          </Link>
        </div>
        <div className="profile nav-item">
          <Link to={"/profile"}>
            <CgProfile />
            <span className="tooltip">Profile</span>
          </Link>
        </div>
      </nav>
    </>
  );
};

export default MealsNavBar;
