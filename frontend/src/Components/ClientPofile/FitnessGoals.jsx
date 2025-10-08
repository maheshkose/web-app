import React from 'react'

const FitnessGoals = ({client}) => {
  return (
    <>
     {/* // Fitness Goals */}
          <section className="profile-section">
            <h3>Fitness Goals</h3>
            <p>
              <strong>Type:</strong> {client.goalType}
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
          </section>
    
    </>
  )
}

export default FitnessGoals