import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./Placeorder.css";
import App_context from "../../../Context/App_context";
import { FaCartPlus } from "react-icons/fa6";
import { TiMinus } from "react-icons/ti";
import { MdAdd } from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";
import { Navigate, useNavigate } from "react-router-dom";
const AddOrderForm = () => {
  const { itemToBuy, setitemToBuy, getRecipeById,addOrder } = useContext(App_context);
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState({});
  const [deliveryFees, setDeliveryFees] = useState(10);
  const [items, setItems] = useState([{ foodId: "", quantity: "",price:"" }]);
  const [amount, setAmount] = useState("500");
  const [paymentType, setPaymentType] = useState("Cash On Delivery");
  const [address, setAddress] = useState({
      phone:"",
    landmark:"",
    street: "",
    city: "Betul",
    state: "Madhay Pradesh",
    postalCode: "46001",
    country: "India",
  });

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    setItems(updatedItems);
  };

  const addItemField = () => {
    setItems([...items, { name: "", qty: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

   
    setItems([{
      foodId:itemToBuy.id,
      quantity:itemToBuy.quantity,
      price:recipe.price
    }]);
   
      const response = await addOrder({
          items: JSON.stringify(items),
          amount,
          address: JSON.stringify(address),
          paymentType,
        })
        
      if (response?.data?.success) {
        toast.success(response.data.message);
navigate('/orders')
      } else {
         toast.error(response?.response?.data?.message === "Client is not authenticated" ?"Login First":response?.response?.data?.message);
      }
    } 
  

  const getRecipeByIdHandler = async () => {
    console.log("itemToBuy", itemToBuy);

    let id = itemToBuy.id;
    const res = await getRecipeById(id);
    if (res?.data?.success) {
      console.log("recipe", res.data.recipe);

      setRecipe(res.data.recipe);
      toast.success(res.data.message);
    } else {
      toast.error(res.response?.data.message);
    }
  };

  useEffect(() => {
    getRecipeByIdHandler();
  }, []);
  useEffect(() => {
    console.log("itemTobuy", itemToBuy.quantity);
    console.log("amount", amount);
  }, [itemToBuy]);

  return (
    <>
      <div className="item-to-buy">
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
                  <strong>Protein:</strong> {recipe.macros?.protein}g
                </p>
                <p>
                  <strong>Carbs:</strong> {recipe.macros?.carbohydrates}g
                </p>
                <p>
                  <strong>Fats:</strong> {recipe.macros?.fats}g
                </p>
                <p>
                  <strong>Calories:</strong> {recipe.calories} kcal
                </p>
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
                  Last updated:{" "}
                  {new Date(recipe.updatedAt).toLocaleDateString()}
                </small>
              </p>

              <div className="btns">
                <button className={"add-remove-btn"}>
                  {
                    <div className="add-remove">
                      <TiMinus
                        onClick={() => {
                          setitemToBuy((prev) => ({
                            ...prev,
                            quantity:
                              prev.quantity > 0 ? (prev.quantity = prev.quantity - 1) : 0,
                          }));
                          
                        }}
                      />
                      <span>{itemToBuy.quantity}</span>
                      <MdAdd
                        onClick={() => {
                          setitemToBuy((prev) => ({
                            ...prev,
                            quantity: (prev.quantity = prev.quantity + 1),
                          }));
                          
                        }}
                      />
                    </div>
                  }
                </button>
              </div>
              <div className="meta"></div>
            </div>
          </div>
        ) : (
          <p>Recipe details not found</p>
        )}
      </div>
      <div className="add-order">
        {/* <h2>Add New Order</h2> */}
        <form className="order-form" onSubmit={handleSubmit}>
          <h2> Delivery-Information</h2>

          <div className="form-section">
            <label>Payment Type:</label>
            <select
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value)}
            required
            >
              <option value="Cash On Delivery">Cash on Delivery</option>
              <option value="Online Payment">Online Payment</option>
            </select>
          </div>

          <div className="form-section">
            <label>Address:</label>
            {Object.keys(address).map((field) => (
              <input
                key={field}
                type="text"
                placeholder={field}
                value={address[field]}
                onChange={(e) =>
                  setAddress({ ...address, [field]: e.target.value })
                }
                required
              />
            ))}
          </div>

          <button type="submit">Submit Order</button>
        </form>
        <div className="total">
          <h2>Total</h2>
          <hr />
          <p>
            sub total : <span>Rs.{recipe.price * itemToBuy.quantity}</span>
          </p>
          <hr />
          <p>
            delivery Fee: <span>Rs.{deliveryFees}</span>
          </p>
          <hr />
          <p>
            total: <span>Rs.{recipe.price * itemToBuy.quantity+deliveryFees}</span>
          </p>
        </div>
      </div>
    </>
  )
};

export default AddOrderForm;
