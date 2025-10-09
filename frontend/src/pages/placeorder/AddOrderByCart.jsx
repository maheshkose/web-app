import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import App_context from "../../../Context/App_context";
import { toast } from "react-toastify";


const AddOrderByCart = () => {
  const [recipe, setRecipe] = useState({});
  const navigate =  useNavigate();
  const { itemToBuy, setitemToBuy, getRecipeById, addOrder, cart, getCart } =
    useContext(App_context);
  const [deliveryFees, setDeliveryFees] = useState(10);
  const [items, setItems] = useState([]);
  const [amount, setAmount] = useState();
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


  const getCartHandler = async () => {
    const res = await getCart();
    console.log("res from getcart", res);
    setAmount(res?.data?.cart?.amount);
    setItems(res?.data?.cart?.items);
  };

  
    const handleSubmit = async (e) => {
      e.preventDefault();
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

  useEffect(() => {
    getCartHandler();
  }, []);

  return (
    <>
      <div></div>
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
            sub total : <span>Rs.{amount}</span>
          </p>
          <hr />
          <p>
            delivery Fee: <span>Rs.{deliveryFees}</span>
          </p>
          <hr />
          <p>
            total: <span>Rs.{amount + deliveryFees}</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default AddOrderByCart;
