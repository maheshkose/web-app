import React, { useContext, useEffect, useState } from 'react'
import './Orders.css'

import App_context from '../../../Context/App_context.jsx';
import OrderCard from '../../Components/OrderCard/OrderCard.jsx';
const Orders = () => {

    const { getUserOrders } = useContext(App_context);
    const [orders, setOrders] = useState([]);

    const getUserOrdersHandler = async () => {
        const res = await getUserOrders();
        console.log("get orders res",res);
        if (res?.data?.success) {
            setOrders(res.data.orders)
        }else{
            setOrders([]);
        }
        
    }

    useEffect(() => {
      getUserOrdersHandler();
    }, [])
    
  return (
    <div className="orders-container">
      {orders?.map((order) => (
        <div className="order-card" key={order._id}>
          <OrderCard order={order}/>
        </div>
      ))}
    </div>

  )
}

export default Orders