import React from 'react'

const ProgressTracker = ({client}) => {
  return (
    <>
     {/* //Progress Tracker  */}
      <section className="profile-section">
        <h3>Progress</h3>
        <p><strong>Weight Trend:</strong> {client.progress.weightTrend}</p>
        <p><strong>Workouts Completed:</strong> {client.progress.workouts}</p>
        {client.progress.beforeAfter && (
          <div className="before-after">
            <img src={client.progress.beforeAfter.before} alt="Before" />
            <img src={client.progress.beforeAfter.after} alt="After" />
          </div>
        )}
      </section>

    
    </>
  )
}

export default ProgressTracker