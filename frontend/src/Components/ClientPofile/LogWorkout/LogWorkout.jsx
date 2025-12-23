import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LogWorkout.css";
import Appointments from "../Appointments";
import App_context from "../../../../Context/App_context";
import { toast } from "react-toastify";
const LogWorkout = () => {
    const {logWorkout} = useContext(App_context);
  //   const [sets, setsets] = useState();
  const [exercise, setExercise] = useState([
    {
      exerciseName: "",
      sets: [{ reps: '', weight: '', unit: "kg" }],
    },
  ]);

  const addExercise = (e) => {
    e.preventDefault();
    setExercise([...exercise, { sets: [{ reps: '', weight: '', unit: "kg" }] }]);
  };
  const addset = (e, exeInd) => {
    e.preventDefault();
    setExercise((prevExercise) => {
      const newExercise = [...prevExercise];
      newExercise[exeInd].sets?.push({ reps: "", weight: "", unit: "kg" });
      return newExercise;
    });
  };
  const onChangehandler = (e, setIndex, exeridx) => {
    const { name, value } = e.target;
    // sets[index].name = value;

    setExercise((prevExercise) => {
      const newExercise = [...prevExercise];
      newExercise[exeridx].sets[setIndex][name] = value;
      return newExercise;
    });
  };
  const removeSet = (exeridx, setindex, e) => {
    e.preventDefault();
    const sets = exercise[exeridx].sets;
    const newSets = sets.filter((set, i) => i !== setindex);
    setExercise((prevExercise) => {
      const newExercise = [...prevExercise];
      newExercise[exeridx].sets = newSets;
      return newExercise;
    });
  };

  const logworkout = async (e) => {
    e.preventDefault();
    //logic to log workout
    console.log(exercise);
    const res = await logWorkout({exercises:exercise});
    if(res?.data?.success){
        toast.success("Workout logged successfully");
        setExercise([
            {
              exerciseName: "",
              sets: [{ reps: '', weight: '', unit: "kg" }],
            },
          ]);
    } else{
        toast.error(res?.response?.data?.message || "Failed to log workout");
    }
  };
  return (
    <div className="log-your-workout">
      <h3>Log your workout</h3>
      <form onSubmit={logworkout}>
      {exercise.map((exer, idx) => (
        <div className="exercise" key={idx}>
          
            <label>
              {" "}
              <span className="exercise-title">Exercise {idx + 1}</span>
              <input
                type="text"
                name="exercise"
                placeholder="Enter Exercise Name"
                value={exer.exerciseName}
                required= {true}
                onChange={(e) => {
                  setExercise((prev) => {
                    const newExercise = [...prev];
                    newExercise[idx].exerciseName = e.target.value;
                    return newExercise;
                  });
                }}
              />
            </label>
            {exer.sets?.map((set, index) => (
              <div className="set" key={index}>
                <span className="set-title">Sets {index + 1}</span>

                <label>
                  Reps:
                  <input
                    type="number"
                    name="reps"
                    value={set.reps}
                    required= {true}
                    onChange={(e) => {
                      onChangehandler(e, index, idx);
                    }}
                  />
                </label>

                <label>
                  Weight:
                  <input
                    type="number"
                    name="weight"
                    required= {true}
                    value={set.weight}
                    onChange={(e) => {
                      onChangehandler(e, index, idx);
                    }}
                  />
                </label>

                <label>
                  Unit:
                  <select
                    name="unit"
                    value={set.unit}
                    required= {true}
                    onChange={(e) => {
                      onChangehandler(e, index, idx);
                    }}
                  >
                    <option value="kg">kg</option>
                    <option value="lbs">lbs</option>
                  </select>
                </label>
                <button
                  onClick={(e) => {
                    e.preventDefault();

                    removeSet(idx, index, e);
                  }}
                >
                  remove
                </button>
              </div>
            ))}
            <button
              onClick={(e) => {
                addset(e, idx);
              }}
            >
              Add Set
            </button>
          
        </div>
      ))}
      <button onClick={addExercise}> Add exercise </button>
      <button type="submit" > Log Workout </button>
      </form>
    </div>
  );
};

export default LogWorkout;
