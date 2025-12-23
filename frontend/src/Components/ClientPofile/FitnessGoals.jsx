import React from 'react'
import { useState } from 'react'
import App_context from '../../../Context/App_context';
import { useContext } from 'react';

const FitnessGoals = ({client}) => {
  const {updateFitnessGoals,addFitnessGoals} = useContext(App_context);
  const [goal, setgoal] = useState("");
  const updateFitnessGoalsHandler = async () => {
    e.preventDefault();
    const res = await updateFitnessGoals({goal});
    if (res.data?.success) {
      toast.success(res.data.message);
    }else{
      toast.error(res?.response?.data?.message);
    }
  }
  const addFitnessGoalsHandler = async () => {
    e.preventDefault();
    const res = await addFitnessGoals({goal});
    if (res.data?.success) {
      toast.success(res.data.message);
    }else{
      toast.error(res?.response?.data?.message);
    }
  }
  return (
    <>
     {/* // Fitness Goals */}
          <section className="profile-section">
            <h3>Fitness Goals</h3>
            <p>
              <strong>Type:</strong>
              
                <input type="text" value={client.goalType} />
             
               
            </p>
            <p>
              <strong>Target:</strong> {client.target}
            </p>
            <p>
              <strong>Timeline:</strong> {client.timeline}
            </p>
            <blockquote className="motivation">
              "{client.motivation}"
            </blockquote>
            <form className='add-goal' onSubmit={addFitnessGoalsHandler}>
              <input type="text" placeholder='Enter your goal' value={goal} onChange={(e)=>{setgoal(e.target.value)}}/>
            <button className='explore-btn'>Add Goals</button>
            </form>
            
          </section>
    
    </>
  )
}

export default FitnessGoals