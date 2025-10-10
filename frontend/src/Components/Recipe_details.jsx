import axios from "axios";
import React from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useContext } from "react";
import App_context from "../../Context/App_context";
import { FaRupeeSign } from "react-icons/fa";
import "../Style/Recipe_Details.css";
import { FaCartPlus } from "react-icons/fa6";
import { TiMinus } from "react-icons/ti";
import { MdAdd } from "react-icons/md";


const Recipe_details = () => {
  const { id } = useParams();
  const { getRecipeById, addToCart, removeFromCart,cart, itemToBuy, setitemToBuy } = useContext(App_context);
  const [recipe, setRecipe] = useState({});
  const navigate = useNavigate();
  const isItemExistsInCart = cart.find((item)=>item.foodId === recipe._id);


  const addToCarthandler = async (foodId) => {
    
     addToCart(foodId);
  }
  const removeFromCartHandler = async (foodId) => {
    removeFromCart(foodId)
  }
  const buyNowHandler = async (id) => {
    console.log("buy now");
    setitemToBuy({id,quantity:1})
    navigate("/meals/addorder")
  }
  const getRecipeByIdHandler = async () => {
    const res = await getRecipeById(id);
    if (res?.data?.success) {
      setRecipe(res.data.recipe);
      toast.success(res.data.message);
    } else {
      toast.error(res.response?.data.message);
    }
  };
  useEffect(() => {
    getRecipeByIdHandler();
  }, []);
useEffect(()=>{
  console.log("cart",cart);
  console.log("isItemExistsInCart", isItemExistsInCart);
  
  
},[cart])
  return (
    <>
      {recipe ? (
        <div className="recipe-card">
          <div className="image-section">
            <img
              src={recipe.imgUrl?.url}
              alt={recipe.title}
              className="recipe-image"
            />
          </div>

          <div className="content-section">
            <h2 className="recipe-title">{recipe.title}</h2>

            <div className="macros">
              <p>
                <strong>Protein:</strong> {recipe.macros?.protein}
              </p>
              <p>
                <strong>Carbs:</strong> {recipe.macros?.carbohydrates}
              </p>
              <p>
                <strong>Fats:</strong> {recipe.macros?.fats}
              </p>
              <p>
                <strong>Calories:</strong> {recipe.calories} 
              </p>
            </div>
            <div className="details">
              <p>{recipe.details}</p>
            </div>

            <div className="ingredients">
              <h4>Ingredients</h4>
              <ul>
                {recipe.ingredients?.map((item) => (
                  <li key={item._id}>
                    {item.name} – {item.qty}
                  </li>
                ))}
              </ul>
            </div>

            <div className="instructions">
              <h4>Instructions</h4>
              <p>{recipe.instructions}</p>
            </div>

            <p>
              <FaRupeeSign /> {recipe.price}
            </p>
            <p>
              <small>
                Last updated: {new Date(recipe.updatedAt).toLocaleDateString()}
              </small>
            </p>

            <div className="btns">
              <button
                className="buy-btn"
                onClick={() =>buyNowHandler(recipe._id) }
              >
                Buy
              </button>

              <button className={isItemExistsInCart?"add-remove-btn":"add-to-cart-btn"} onClick={()=>{ if(isItemExistsInCart){return}addToCarthandler(recipe._id)}}>
                {
                  
                isItemExistsInCart ?
                cart?.map(element => {
                  if (element.foodId === recipe._id) {
                    if (element.quantity > 0) {
                      return <>
                        <div className="add-remove">
                            <TiMinus onClick={()=>removeFromCartHandler(recipe._id)}/>
                            <span>{element.quantity}</span>
                            <MdAdd onClick={()=>{addToCarthandler(recipe._id)}}/>
                        </div>
                      </>
                    }
                  }
                }):<>
                <FaCartPlus />
                <span className="tooltip" >Add to cart</span>
                </>
                }
                
              </button>
            </div>
            <div className="meta"></div>
          </div>
        </div>
      ) : (
        <p>Recipe details not found</p>
      )}
    </>
  );
};
export default Recipe_details;
