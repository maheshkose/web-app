import express from "express"
import { isAdminAuthenticated, isClientAuthenticated } from "../Middleware/Authenticate.js";
import { addOrder, cancelOrder, getAllOrders, getOrderById, getUserOrderById, updateOrderStatus } from "../Controllers/orderController.js";
const orderRouter = express.Router();
//add
orderRouter.post("/add",isClientAuthenticated,addOrder);
//get all 
orderRouter.get('/getall',isAdminAuthenticated,getAllOrders);
//get order by id
orderRouter.get("/getorder/:id",getOrderById);
//cancel order
orderRouter.get('/cancellorder/:id',isClientAuthenticated,cancelOrder);
//get user orders
orderRouter.get('/userorders',isClientAuthenticated,getUserOrderById);
//update order status
orderRouter.put('/updateorderstatus',isAdminAuthenticated,updateOrderStatus);

export default orderRouter;