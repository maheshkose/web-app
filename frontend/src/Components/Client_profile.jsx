import React, { useContext, useEffect } from "react";
import "../Style/ClientProfile.css"; // Or use styled-components / Tailwind
import App_context from "../../Context/App_context";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ProgressTracker from "./ClientPofile/ProgressTracker";
import FitnessGoals from "./ClientPofile/FitnessGoals";
import MealPlan from "./ClientPofile/MealPlan";
import Appointments from "./ClientPofile/Appointments";
import Personal_info from "./ClientPofile/Personal_info";
import { MdChangeCircle } from "react-icons/md";
import { useState } from "react";
import { toast } from "react-toastify";

const ClientProfile = () => {
  const {
    navNum,
    setnavNum,
    showProfileMenu,
    setShowProfileMenu,
    user,
    changeProfileImage,
  } = useContext(App_context);
  const [client, setclient] = useState(user.client);
  console.log("setShowProfileMenu", showProfileMenu);
  const [isEdit, setIsEdit] = useState(false);
  const [imgUrl, setimgUrl] = useState(null);
  const [profileImg, setProfileImg] = useState(null);
  console.log("isEdit", isEdit);

  const filechangeHandler = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return toast.error("No file selected");

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setProfileImg(reader.result);
        setimgUrl(file);
      };

      const payload = new FormData();
      payload.append("imgUrl", file);

      const res = await changeProfileImage(payload);
      if (res?.data?.success) {
        toast.success(res.data.message);
      } else {
        toast.error(res?.response?.data?.message);
      }
    } catch {
      toast.error(err.message || "Something went wrong");

    }
  };

  // useEffect(() => {
  //   console.log(navNum);

  // }, [navNum])

  return (
    <div className="profile-container profile-container-info">
      {/* Header */}
      <div className="profile-header">
        {/* <img
          src={client?.personalInfo?.avatarUrl || "/default-avatar.png"}
          alt="Profile"
          className="profile-avatar"
        /> */}
        <div className="change-profile-img">
          <img src={profileImg || client?.personalInfo?.avatarUrl} alt="" className="profile-avatar" />
          <label>
            <MdChangeCircle />
            <input
              type="file"
              onChange={(e) => {
                filechangeHandler(e);
              }}
              className="edit-profile"
            />
          </label>
        </div>

        <div>
          <h2>{user?.name}</h2>
          <p className="goal-tagline">Goal: {client?.fitnessGoals?.goal}</p>
        </div>
        <button
          className="edit-btn"
          onClick={() => {
            setIsEdit(true);
          }}
        >
          Edit
        </button>
      </div>

      <div className="profileSection">
        {navNum === 1 && (
          <Personal_info
            client={client.personalInfo}
            isEdit={isEdit}
            setIsEdit={setIsEdit}
          />
        )}
        {navNum === 2 && <MealPlan client={client} />}
        {navNum === 3 && <FitnessGoals client={client.fitnessGoals} />}
        {navNum === 4 && <ProgressTracker client={client.progressTracker} />}
        {/* {navNum === 5 && <Appointments client={client.appointments} />} */}
      </div>

      {/* Motivational Feed */}
      <div className="profile-section">
        <h3>Motivational Feed</h3>
        <ul className="feed-list">
          {client.feed.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
        <button
          className="explore-btn"
          onClick={() => {
            setShowProfileMenu(true);
            console.log("cllicked");
          }}
        >
          Explore More
        </button>
      </div>
    </div>
  );
};

export default ClientProfile;
