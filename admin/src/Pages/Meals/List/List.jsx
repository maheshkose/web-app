import React, { useContext, useEffect, useState } from 'react'
import './List.css'
import App_Context from '../../../Context/App_Context';
import { toast } from 'react-toastify';
import { FaRupeeSign } from "react-icons/fa";
import { SlEnergy } from "react-icons/sl";
import { useNavigate } from 'react-router-dom';
const List = () => {
  const {getAllRecipe,getRecipeById,editRecipeById,deleteRecipeById,recipeById, setRecipeById} = useContext(App_Context);
  const [recipeList, setRecipeList] = useState([]);
  
  const navigate = useNavigate(); 

  const getAllRecipeHandler = async () => {
    const res = await getAllRecipe();
    if (res?.data?.success) {
      setRecipeList(res.data.recipes);
      toast.success(res?.data?.message);
    }else{
      toast.error(res?.response?.data?.message)
    }
  }

  const getRecipeByIdHandler = async (id) => {
    const res = await getRecipeById(id)
    if (res?.data?.success) {
      toast.success(res.data.message);
      setRecipeById(res.data.recipe);
      navigate('/meals/recipedetails');
    }else{
      toast.error(res.response?.data?.message)
    }
  }
   
  useEffect(()=>{
    getAllRecipeHandler();
  },[]);
  return (
    <div className='list-page'>
      <div className="list-container">
        {
          recipeList && recipeList.length !== 0 ? recipeList.map((recipe,index)=>(
            <div key={index} className='recipe-card'>
              <div className="img-div" onClick={()=>{getRecipeByIdHandler(recipe._id)}}>
                <img src={recipe.imgUrl.url} alt="" />
              </div>
              <div className="details">
                <div className="title-ratings">
                  <p>{recipe.title}</p>
                  {/* <img src="" alt="" /> */}
                </div>
                <div className="price-calories-protien">
                  <p><FaRupeeSign /> {recipe.price}</p>
                  <p><SlEnergy/> {recipe.calories}Kcal</p>
                  <p>{recipe.macros.protein}</p>

                </div>
                
              </div>
              
            </div>
          ))
           :
           <><><p>No recipes Found</p></></>
        }
        </div>
    </div>
  )
}

export default List