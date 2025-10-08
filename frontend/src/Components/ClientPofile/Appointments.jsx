import React from 'react'

const Appointments = ({client}) => {
  return (
    <>
        <section className="profile-section" >
        <h3>Appointments</h3>
        <ul>
          {client.appointments.map((appt, idx) => (
            <li key={idx}>{appt.date} with {appt.doctor}</li>
          ))}
        </ul>
        <button className="book-btn">Book New Appointment</button>
      </section>
    
    </>
  )
}

export default Appointments