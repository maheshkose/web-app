import { User } from "../Models/User.js";
import catchAsyncError from "./cathAscynerror.js";
import jwt from "jsonwebtoken";
import ErrorHandler from "./errorHandler.js";


export const isAdminAuthenticated = catchAsyncError(async (req, res, next) => {
    const token = req.cookies.adminToken;

    if (!token) {
         return next(new ErrorHandler("Admin is not authenticated",400));
    }
     let decode;
    try {
          decode = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return next(new ErrorHandler("Invalid or expired token",401));
    }
    
     const user = await User.findById(decode._id);
     req.user = user;

    
    if (!user) {
        return next(new ErrorHandler(`${req.user?.role} is not authorized for this role`,403))
    }
    next();
});

export const isClientAuthenticated = catchAsyncError(async (req,res,next) => {
    const token = req.cookies.clientToken;
     if (!token) {
         return next(new ErrorHandler("Client is not authenticated",400));
    }
    let decode;
    try {
        decode = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return next(new ErrorHandler("Invalid or expired token",401));
    }
    
    req.user = await User.findById(decode._id);
     
    if (!req.user) {
         return next(new ErrorHandler("Client is not authenticated",400));
    }
    next();

})