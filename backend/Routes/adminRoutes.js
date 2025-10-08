import { EditAdminDetails, editAdminPreferences } from "../Controllers/adminControllers.js";
import express from "express";
import { isAdminAuthenticated } from "../Middleware/Authenticate.js";

const adminRouter = express.Router();

adminRouter.put('/editadmindetails', isAdminAuthenticated,EditAdminDetails)
adminRouter.put('/editadminpreferences', isAdminAuthenticated, editAdminPreferences)


export default adminRouter;