import React from 'react'
import './Orders.css'
import App_Context from '../../../Context/App_Context';
import { useContext } from 'react';
import { useState } from 'react';
import { toast } from 'react-toastify';

const Orders = () => {
  const {getAllOrders, getOrderById, updateOrderStatus} = useContext(App_Context);
  const [orders, setOrders] = useState([]);

  React.useEffect(() => {
    getAllOrdersHandler();
  }, []);

  const getAllOrdersHandler = async () => {
    const res = await getAllOrders();
    console.log(res);
    if (res.data.success) {
      setOrders(res.data.orders);
    }else{
      toast.error(res.response.data.message);
    }
  }

  return (
    <div>Orders</div>
  )
}

export default Orders