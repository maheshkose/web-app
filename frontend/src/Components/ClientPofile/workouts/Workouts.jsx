import React, { useContext, useEffect, useState } from "react";
import "./Workouts.css";
import App_context from "../../../../Context/App_context";
const Workouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const { getLogWorkoutsOfClient, getLogWorkoutByDate } = useContext(App_context);

  const fetchWorkouts = async () => {
    const res = await getLogWorkoutsOfClient();
    if (res?.data?.success) {
      setWorkouts(res.data.logWorkouts);
    }else{
        setWorkouts([]);
    }
  };
  useEffect(() => {
    fetchWorkouts();
  }, []);
  
  return  <div className="workouts">

    <h2>Your Logged Workouts</h2>
    {workouts && workouts.length > 0 ? (
        workouts.map((workout,idx) => (
            <div key={idx} className="workout-card">
                <h3>Date: {new Date(workout.date).toLocaleDateString('en-Us',{
                    day:'numeric',
                    month:'long',
                    year:'numeric'
                })}</h3>
                {/* Exercises */}
          {workout.exercises.map((exercise, exIndex) => (
            <div className="exercise-block" key={exIndex}>
              <h4 className="exercise-name">{exercise.exerciseName}</h4>

              {/* Sets */}
              {exercise.sets.map((set, setIndex) => (
                <div className="set-row" key={setIndex}>
                  <span><b>Set {setIndex + 1}:</b></span>
                  <span>Reps: {set.reps}</span>
                  <span>Weight: {set.weight}</span>
                  <span>Unit: {set.unit}</span>
                </div>
              ))}
            </div>
          ))}
            </div>
        ))
    ) : <p> No workouts logged yet.</p>}
  </div>
};

export default Workouts;
