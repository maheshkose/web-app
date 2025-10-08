import React, { useContext } from 'react';
import './RecipeDetails.css'; // Link to the CSS file
import App_Context from '../../Context/App_Context';
import { useNavigate } from 'react-router-dom';

const RecipeDetails = ({ recipe }) => {
    const {deleteRecipeById} =useContext(App_Context);

  const {
    title,
    calories,
    price,
    imgUrl,
    instructions,
    macros,
    ingredients,
    updatedAt,
  } = recipe;

  const navigate = useNavigate();
  const deleteRecipeByIdHandler = async (id) => {
      const res = await deleteRecipeById(id)
      if (res?.data?.success) {
        toast.success(res.data.message);
        
      }else{
        toast.error(res.response?.data?.message)
      }
    }

  return (
    <div className="recipe-details-page">
    <div className="recipe-card">
      <img src={imgUrl?.url} alt={title} className="recipe-image" />

      <h2 className="recipe-title">{title}</h2>

     

      <p className="recipe-instructions">
        <strong>Instructions:</strong> {instructions}
      </p>
       <div className="recipe-ingredients">
        <strong>Ingredients:</strong>
        <ul>
          {ingredients?.map((item, index) => (
            <li key={index}>{item.name} - {item.quantity}</li>
          ))}
        </ul>
      </div>

      <div className="recipe-macros">
        <strong>Macros:</strong>
        <ul>
          <li>Protein: {macros?.protein}g</li>
          <li>Carbs: {macros?.carbohydrates}g</li>
          <li>Fats: {macros?.fats}g</li>
        </ul>
      </div>
       <div className="recipe-meta">
        <span>{calories} kcal</span> | <span>₹{price}</span>
      </div>

     

      <div className="recipe-updated">
        Last updated: {new Date(updatedAt).toLocaleDateString()}
      </div>
      <div className="buttons">
                  <button onClick={()=>navigate('/meals/editrecipe')}>Edit</button>
                  <button onClick={()=>{deleteRecipeById(recipe._id)}}>Delete</button>
                </div>
    </div>
    </div>
  );
};

export default RecipeDetails;
