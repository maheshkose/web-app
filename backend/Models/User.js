import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import adminSchema from "./adminModel.js";
import { clientSchema } from "./clientSchema.js";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, " name must be provided"],
    trim: true,
  },
  password: {
    type: String,
    required: [true, " password must be provided"],
    minlength: [8, "Password must contain atleast 8 character"],
  },
  email: {
    type: String,
    required: [true, "Email must be provided"],
    unique: true, // Optional: ensures no duplicate emails
    lowercase: true, // Optional: normalizes email casing
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      "Please provide a valid email address",
    ],
  },
  role: {
    type: String,
    required: [true, "Role must be provided"],
    trim: true,
    enum: ["client", "trainer", "admin"], // Optional: restrict roles
    default: "client",
  },
  adminDetails:{
    type:adminSchema,
    default:{}
  },
  client:{
    type:clientSchema,
    default:{}
  }
},
{timestamps:true});


userSchema.methods.generatejsonwebtoken = function () {
  return jwt.sign(
    { _id: this._id }, // payload
    process.env.JWT_SECRET, // secret key
    { expiresIn: process.env.JWT_EXPIRE } // token expiry
  );
};

export const User = mongoose.model("User", userSchema);
