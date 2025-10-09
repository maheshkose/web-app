import React, { useContext, useEffect, useState } from "react";
import "./Orders.css";

import App_context from "../../../Context/App_context.jsx";
import OrderCard from "../../Components/OrderCard/OrderCard.jsx";
import Slider from "../../Components/Slider.jsx";
const Orders = () => {
  const { getUserOrders,isAuthenticated } = useContext(App_context);
  const [orders, setOrders] = useState([]);

  const getUserOrdersHandler = async () => {
    const res = await getUserOrders();
    console.log("get orders res", res);
    if (res?.data?.success) {
      setOrders(res.data.orders);
    } else {
      setOrders([]);
    }
  };

  useEffect(() => {
    getUserOrdersHandler();
  }, []);

  return (
    <>
   {  isAuthenticated ?
    <div className="orders-container">
      {orders && orders.length != 0 ? (
        orders?.map((order) => (
          <div className="order-card" key={order._id}>
            <OrderCard order={order} />
          </div>
        ))
      ) : (
        <> <p>No Orders found</p></>
      )}
    </div> :
    <Slider/>
    } 
    </>
  );
};

export default Orders;
