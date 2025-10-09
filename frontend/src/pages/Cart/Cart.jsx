import React, { useContext, useEffect } from "react";
import "./Cart.css";
import App_context from "../../../Context/App_context";
import { Link, useNavigate } from "react-router-dom";
import Slider from "../../Components/Slider";

const Cart = () => {
  const { cart, getCart, isAuthenticated } = useContext(App_context);
  const navigate = useNavigate();
  useEffect(() => {
    getCart();
  }, []);

  return (
    <>
      {isAuthenticated ? (
        <div className="cart">
          <div className="cart-container">
            {cart && cart.length > 0 ? (
              cart.map((item, index) => (
                <div className="cart-item-card" key={index}>
                  <div className="img-div">
                    <Link to={`/meals/recipedetails/${item.foodId}`}>
                      <img
                        src={item.foodItem?.imgUrl?.url || "/images/logo.png"}
                        alt=""
                      />
                    </Link>
                  </div>
                  <div className="recipe-details">
                    <p>Quantity : {item.quantity}</p>
                    <p>Price : {item.foodItem?.price}</p>
                  </div>
                </div>
              ))
            ) : (
              <p>Your cart is empty</p>
            )}
          </div>
          <div onClick={() => navigate("/meals/addorderbycart")}>
            PlaceOrder
          </div>
        </div>
      ) : (
        <Slider />
      )}
    </>
  );
};

export default Cart;
