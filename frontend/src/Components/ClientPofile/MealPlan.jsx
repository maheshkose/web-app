import React from 'react'

 const MealPlan = ({client}) => {
  return (
    <>
         <section className="profile-section">
        <h3>Meal Plan</h3>
        <p><strong>Plan:</strong> {client.mealPlan.name}</p>
        <p><strong>Calories:</strong> {client.mealPlan.calories} kcal/day</p>
        <ul className="macro-list">
          <li>Protein: {client.mealPlan.protein}g</li>
          <li>Carbs: {client.mealPlan.carbs}g</li>
          <li>Fats: {client.mealPlan.fats}g</li>
        </ul>
        <button className="view-btn">View Full Plan</button>
      </section>
    
    </>
  )
}

export default MealPlan