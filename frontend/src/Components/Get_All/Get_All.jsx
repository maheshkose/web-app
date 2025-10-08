import axios from "axios";

import React, { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import "./Get_All.css";
import { FaRupeeSign } from "react-icons/fa";
import { FaFireAlt } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa6";
import { TiMinus } from "react-icons/ti";
import { MdAdd } from "react-icons/md";
import App_context from "../../../Context/App_context";

const Get_All = () => {
  const [recipes, setRecipes] = useState([]);
  const { getAll } = useContext(App_context);
  const navigate = useNavigate();

  const { getRecipeById, addToCart, removeFromCart, cart,setitemToBuy } =
    useContext(App_context);

  const addToCarthandler = async (foodId) => {
    const res = await addToCart(foodId);
    if (res?.data?.success) {
      toast.success(res.data.message);
    } else {
      toast.error(res.response?.data.message);
    }
  };
  const removeFromCartHandler = async (foodId) => {
    const res = await removeFromCart(foodId);
    if (res?.data?.success) {
      toast.success(res.data.message);
    } else {
      toast.error(res.response?.data.message);
    }
  };
  const getAllHandler = async () => {
    const res = await getAll();
    if (res?.data?.success) {
      setRecipes(res.data.recipes);
      toast.success(res.data.message);
    } else {
      toast.error(res.response?.data.message);
    }
  };
   const buyNowHandler = async (id) => {
    console.log("buy now");
    setitemToBuy({id,quantity:1})
    navigate("/meals/addorder")
  }

  useEffect(() => {
    getAllHandler();
  }, []);

  useEffect(() => {
    console.log("cart", cart);
  }, [cart]);

  return (
    <>
      <div className=" css-container ">
        {recipes && recipes.length > 0 ? (
          recipes.map((recipe, index) => {
            const isItemExistsInCart = cart.find(
              (item) => item.foodId === recipe._id
            );
            return (
              <div key={index} className="card">
                <div className="img-div">
                  <Link to={`/meals/recipedetails/${recipe._id}`}>
                    <img
                      src={recipe.imgUrl.url}
                      alt={recipe.title}
                      className="recipe-image"
                    />
                  </Link>
                </div>
                <div className="recipe-details ">
                  <div className="recipe-title-rating">
                    <p className="recipe-title">{recipe.title}</p>
                    <img src="/images/rating_starts.png" alt="****" />
                  </div>

                  <div className="combind">
                    <div className="info-box">
                      <p>
                        <FaRupeeSign /> {recipe.price}
                      </p>
                      <p>
                        <strong>Protien:</strong> {recipe.macros.protein}
                      </p>
                      <p>
                        <FaFireAlt />
                        {recipe.calories}
                      </p>
                    </div>

                    {/* <div className="macros-box">
                    <h4>Macronutrients</h4>
                    <ul>
                      <li>
                        <span>Carbohydrates:</span>{" "}
                        {recipe.macros.carbohydrates} g
                      </li>
                      <li>
                        <span>Protein:</span> {recipe.macros.protein} g
                      </li>
                      <li>
                        <span>Fats:</span> {recipe.macros.fats} g
                      </li>
                    </ul>
                  </div> */}
                  </div>
                  <div className="btns">
                    <button
                      className="buy-btn"
                      onClick={() => buyNowHandler(recipe._id)}
                    >
                      Buy
                    </button>
                    <button
                      className={
                        isItemExistsInCart
                          ? "add-remove-btn"
                          : "add-to-cart-btn"
                      }
                      onClick={() => {
                        if (isItemExistsInCart) {
                          return;
                        }
                        addToCarthandler(recipe._id);
                      }}
                    >
                      {isItemExistsInCart ? (
                        cart?.map((element, index) => {
                          if (element.foodId === recipe._id) {
                            if (element.quantity > 0) {
                              return (
                                
                                  <div className="add-remove" key={index}>
                                    <TiMinus
                                      onClick={() =>
                                        removeFromCartHandler(recipe._id)
                                      }
                                    />
                                    <span>{element.quantity}</span>
                                    <MdAdd
                                      onClick={() => {
                                        addToCarthandler(recipe._id);
                                      }}
                                    />
                                  </div>
                               
                              );
                            }
                          }
                        })
                      ) : (
                        <>
                          <FaCartPlus />
                          <span className="tooltip">Add to cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <h1>No recipes found</h1>
        )}
      </div>
    </>
  );
};

export default Get_All;
