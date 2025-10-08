import React, { useContext } from 'react';
import './OrderCard.css';
import App_context from '../../../Context/App_context';
import { toast } from 'react-toastify';

const OrderCard = ({ order }) => {

    const {cancelOrder} = useContext(App_context);
    const cancelOrderHandler = async (id) => {
        const res = await cancelOrder(id);
        if (res?.data?.success) {
            toast.success(res.data.message)
        }else{
            toast.error(res.response?.data?.message);
        }
    }
  return (
    <div className="order-card">
      <h3>Order ID: {order._id}</h3>

      <div className="order-meta">
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Payment:</strong> {order.payment ? 'Paid' : 'Pending'} ({order.paymentType})</p>
        <p><strong>Amount:</strong> ₹{order.amount}</p>
        <p><strong>Created At:</strong> {new Date(order.createdAt).toLocaleString()}</p>
      </div>

      <div className="order-address">
        <h4>Delivery Address</h4>
        <p>
          {order.address?.street}, {order.address?.landmark}, {order.address?.city},<br />
          {order.address?.state}, {order.address?.country} - {order.address?.postalCode}<br />
          <strong>Phone:</strong> {order.address?.phone}
        </p>
      </div>

      <div className="order-items">
        <h4>Items</h4>
        {order.items?.map((item) => (
          <div className="food-item" key={item._id}>
            <img src={item.foodItem?.imgUrl?.url} alt={item.foodItem?.title} className="food-image" />
            <div className="food-details">
              <h5>{item.foodItem?.title}</h5>
              {/* <p>{item.foodItem?.details}</p> */}
              {/* <p><strong>Instructions:</strong> {item.foodItem?.instructions}</p> */}
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Price:</strong> ₹{item.foodItem?.price}</p>
              <div className="macros">
                <p><strong>Protein:</strong> {item.foodItem?.macros?.protein}</p>
                <p><strong>Carbs:</strong> {item.foodItem?.macros?.carbohydrates}</p>
                <p><strong>Fats:</strong> {item.foodItem?.macros?.fats}</p>
                <p><strong>Calories:</strong> {item.foodItem?.calories}</p>
                <p>per 100g </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="buttons">
        <button className={ order.status === "Cancelled"?"Cancelled":'cancel-order-btn'} onClick={()=>{cancelOrderHandler(order._id)}}>{order.status === "Cancelled"?"Cancelled" :"Cancel Order"}</button>
      </div>
    </div>
  );
};

export default OrderCard;