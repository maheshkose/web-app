import express from "express";
import { adminDetails, clientDetails, loginAdmin, loginClient, logoutAdmin, logoutClient, registerAdmin, registerClient,  } from "../Controllers/userController.js";
import { isAdminAuthenticated, isClientAuthenticated } from "../Middleware/Authenticate.js";


const userRouter = express.Router();

//register
userRouter.post('/client/register',registerClient);
userRouter.post('/admin/register',isAdminAuthenticated,registerAdmin);
//login
userRouter.post('/client/login',loginClient);
userRouter.post('/admin/login',loginAdmin);
//user details
userRouter.get('/clientdetails',isClientAuthenticated,clientDetails);
//admin details
userRouter.get('/admindetails',isAdminAuthenticated,adminDetails);
//admin logOut
userRouter.get('/admin/logout',isAdminAuthenticated,logoutAdmin);
//client logout
userRouter.get('/client/logout',isClientAuthenticated,logoutClient);

export default userRouter;