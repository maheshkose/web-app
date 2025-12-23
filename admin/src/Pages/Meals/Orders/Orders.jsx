import React from 'react'
import './Orders.css'
import App_Context from '../../../Context/App_Context';
import { useContext } from 'react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import OrderCard from '../../../Components/OrderCard/OrderCard';

const Orders = () => {
  const {getAllOrders, getOrderById, updateOrderStatus} = useContext(App_Context);
  const [orders, setOrders] = useState([]);
  const [reMount, setReMount] = useState(false);

  React.useEffect(() => {
    getAllOrdersHandler();
  }, [reMount]);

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
    <div className="orders-container">
      {orders && orders.length != 0 ? (
        orders?.map((order) => (
          <div className="order-card" key={order._id}>
            <OrderCard order={order} setReMount={setReMount} reMount={reMount} />
          </div>
        ))
      ) : (
        <> <p>No Orders found</p></>
      )}
      </div>
  )
}

export default Orders