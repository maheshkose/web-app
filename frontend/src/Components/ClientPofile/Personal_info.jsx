import React from "react";
import { useContext } from "react";
import { useState } from "react";
import App_context from "../../../Context/App_context";

const Personal_info = ({ client, isEdit, setIsEdit }) => {
   const {editPersonalInfo} = useContext(App_context);
  const [data, setData] = useState({
    age: client.age,
    gender: client.gender,
    height: client.height,
    weight: client.weight,
    idealWeight: client.idealWeight,
    targetWeight: client.targetWeight,
    activityLevel: client.activityLevel,
  });
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const res = await editPersonalInfo(data);
    if (res.data?.success) {
      setIsEdit(false);
      toast.success(res.data.message);
    }else{
      toast.error(res?.response?.data?.message);
    }
  }
 

  return (
    <>
      // Personal Info
      <section className="profile-section">
        <h3>Personal Info</h3>
        <form onSubmit={onSubmitHandler}>
        <ul className="info-list">
          <li>
            <strong>Age:</strong>
            {isEdit ? (
              <input
                type="number"
                value={data.age}
                onChange={(e) => setData({ ...data, age: e.target.value })}
              />
            ) : (
              ` ${data.age}`
            )}
          </li>
          <li>
            <strong>Gender:</strong>{" "}
            {isEdit ? (
              <select
                name="gender"
                onChange={(e) => {
                  setData({ ...data, gender: e.target.value });
                }}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : (
              `${data.gender}`
            )}
          </li>
          <li>
            <strong>Height:</strong>
            {isEdit ? (
              <>
                <input
                  type="number"
                  value={data.height}
                  onChange={(e) => {
                    setData({ ...data, height: e.target.value });
                  }}
                />{" cm"}
                
              </>
            ) : (
              `${data.height}`
            )}
          </li>
          <li>
            <strong>Weight:</strong>
            {isEdit ? (
              <>
                {" "}
                <input
                  type="number"
                  value={data.weight}
                  onChange={(e) => {
                    setData({ ...data, weight: e.target.value });
                  }}
                />{" kg"}
                
              </>
            ) : (
              `${data.weight}`
            )}
          </li>
          <li>
            <strong>Ideal Weight:</strong>
            {isEdit ? (
              <>
                {" "}
                <input
                  type="number"
                  value={data.idealWeight}
                  onChange={(e) => {
                    setData({ ...data, idealWeight: e.target.value });
                  }}
                />{" kg"}
                
              </>
            ) : (
              `${data.idealWeight}`
            )}
          </li>
          <li>
            <strong>Target Weight:</strong>
            {isEdit ? (
              <>
                {" "}
                <input
                  type="number"
                  value={data.targetWeight}
                  onChange={(e) => {
                    setData({ ...data, targetWeight: e.target.value });
                  }}
                /> <span> kg</span>
                
                
              </>
            ) : (
              `${data.targetWeight}`
            )}
          </li>
          <li>
            <strong>Activity Level:</strong>
            {isEdit ? (
              <select
                name="activityLevel"
                onChange={(e) => {
                  setData({ ...data, activityLevel: e.target.value });
                }}
              >
                {[
                  "Sedentary",
                  "Light",
                  "Moderate",
                  "Active",
                  "Very Active",
                ].map((m, index) => {
                  return (
                    <option key={index} value={m}>
                      {m}
                    </option>
                  );
                })}
              </select>
            ) : (
              `${data.activityLevel}`
            )}
          </li>
        </ul>

       {isEdit ?  <button type="submit" >save</button> : ""}
        </form>
      </section>
    </>
  );
};

export default Personal_info;
