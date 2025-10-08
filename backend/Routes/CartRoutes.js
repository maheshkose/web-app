import express from "express";
import { isClientAuthenticated } from "../Middleware/Authenticate.js";
import { addToCart, deleteCart, getCart, removeFromCart } from "../Controllers/cartControllers.js";


const cartRouter = express.Router();


cartRouter.post('/addtocart', isClientAuthenticated, addToCart);
cartRouter.post('/removefromcart', isClientAuthenticated, removeFromCart);
cartRouter.get('/getcart', isClientAuthenticated, getCart);
cartRouter.delete('/deletecart', isClientAuthenticated, deleteCart);


export default cartRouter