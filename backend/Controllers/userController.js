import catchAsyncError from "../Middleware/cathAscynerror.js";
import ErrorHandler from "../Middleware/errorHandler.js";
import{ User }from "../Models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { generateToken } from "../utils/jwtToken.js";


export const registerAdmin = catchAsyncError(async (req,res,next) => {
    const {name, email, password} = req.body;

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
        return next(new ErrorHandler("Fill all fields",400))
    }
    //if email already exists 
    let user = await User.findOne({email});
    if (user) {
         return next(new ErrorHandler("User with this email already exists",400))
    }

    const hashPass = await bcrypt.hash(password,10);
    user = await User.create({name, email,password:hashPass,role:"admin",client:null});

    res.status(200).json({
        success:true,
        message:"User Registered successfully",
        user:{name,email}
    });
});
export const registerClient = catchAsyncError(async (req,res,next) => {
    const {name, email, password} = req.body;

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
        return next(new ErrorHandler("Fill all fields",400))
    }
    //if email already exists 
    let user = await User.findOne({email});
    if (user) {
         return next(new ErrorHandler("User with this email already exists",400))
    }

    const hashPass = await bcrypt.hash(password,10);
    user = await User.create({name, email,password:hashPass,role:"client",adminDetails:null});

    res.status(200).json({
        success:true,
        message:"User Registered successfully",
        user:{name,email}
    });
});

export const loginClient = catchAsyncError(async (req,res,next) => {
    const { email, password} = req.body;
     if (!email?.trim() || !password?.trim()) {
        return next(new ErrorHandler("Fill all fields",400))
    }

    const user = await User.findOne({email});

    if (!user) {
        return next(new ErrorHandler("wrong Email",400))
    }
    if (user.role !== "client") {
        return next(new ErrorHandler("You are not a client",400))
    }

    const isPass = await bcrypt.compare(password, user.password);

    if (!isPass) {
        return next(new ErrorHandler("Wrong password",400))
    }

   

    generateToken(user,`Client Logged in successfully`,200,res)

}) 
export const loginAdmin = catchAsyncError(async (req,res,next) => {
    const { email, password} = req.body;
     if (!email?.trim() || !password?.trim()) {
        return next(new ErrorHandler("Fill all fields",400))
    }

    const user = await User.findOne({email});

    if (!user) {
        return next(new ErrorHandler("wrong Email",400))
    }
    if (user.role !== "admin") {
        return next(new ErrorHandler("You are not a admin",400))
    }

    const isPass = await bcrypt.compare(password, user.password);

    if (!isPass) {
        return next(new ErrorHandler("Wrong password",400))
    }

   

    generateToken(user,`admin Logged in successfully`,200,res)

}) 

export const clientDetails = catchAsyncError(async (req,res,next) => {
    
    
    const user = await User.findById(req.user._id);
    if (!user) {
        return next(new ErrorHandler("User not Found",400))
    }

    const {password,...safeuser} = user.toObject();
    res.status(200).json({
        success:true,
        message:"User details fetched successfully",
        user:safeuser
    })
})
export const adminDetails = catchAsyncError(async (req,res,next) => {
    const user = await User.findById(req.user._id);
    if (!user) {
        return next(new ErrorHandler("User not Found",400))
    }
    res.status(200).json({
        success:true,
        message:"User details fetched successfully",
        user
    })
})



export const logoutAdmin = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("adminToken", "", { httpOnly: true, expires: new Date(Date.now()) })
    .json({
      success:true,
      message:"Admin logOut Successful"
    });
});

export const logoutClient = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("clientToken", "", { httpOnly: true, expires: new Date(Date.now()) })
    .json({
      success:true,
      message:"client logOut Successful"
    });
});

