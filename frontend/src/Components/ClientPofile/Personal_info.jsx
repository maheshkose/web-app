import React from 'react'

const Personal_info = ({client}) => {
  return (
    <>
       //    Personal Info
          <section className="profile-section">
            <h3>Personal Info</h3>
            <ul className="info-list">
              <li>
                <strong>Age:</strong> {client.age}
              </li>
              <li>
                <strong>Gender:</strong> {client.gender}
              </li>
              <li>
                <strong>Height:</strong> {client.height} cm
              </li>
              <li>
                <strong>Weight:</strong> {client.weight} kg
              </li>
              <li>
                <strong>Activity Level:</strong> {client.activityLevel}
              </li>
            </ul>
          </section>
    
    </>
  )
}

export default Personal_info