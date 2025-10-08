import catchAsyncError from "../Middleware/cathAscynerror.js";
import ErrorHandler from "../Middleware/errorHandler.js";

import cloudinary from "cloudinary";
import { User } from "../Models/User.js";
import { adminDetails } from "./userController.js";

export const EditAdminDetails = catchAsyncError(async (req, res, next) => {
  const user = req.user;
  const { name, phone } = req.body;

  const imgUrl = req.files?.imgUrl;
  if (!imgUrl) {
    return next(new ErrorHandler("Image Url is undefined", 400));
  }
  const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedFormats.includes(imgUrl.mimetype)) {
    return next(new ErrorHandler("file format not supported", 400));
  }

  const cloudinaryResponse = await cloudinary.uploader.upload(
    imgUrl.tempFilePath
  );
  if (!cloudinaryResponse || cloudinaryResponse.error) {
    console.log(
      "cloudinary error",
      cloudinaryResponse.error || "unknwon cloudinary error"
    );
  }
  const existingUser = await User.findById(user._id);
  const updatedDetails = {
    ...existingUser.adminDetails.toObject(),
    phone,
    avatar: {
      public_id: cloudinaryResponse.public_id,
      url: cloudinaryResponse.secure_url,
    },
  };
  const updatedUser = await User.findByIdAndUpdate(
    user._id,
    {
      name,
      adminDetails: updatedDetails,
    },
    { new: true }
  );

  res.status(200).json({
    success: true,
    message: "Admin profile updated successfully",
    updatedUser,
  });
});

export const editAdminPreferences = catchAsyncError(async (req, res, next) => {
  const {  language, theme, notifications } = req.body;
  const user = req.user;
  // console.log("user", user);
const existingUser = await User.findById(user._id);
if (!existingUser) {
    return res.status(404).json({ success: false, message: "user not found" });
}
const updatedDetails = {
    // ...existingUser.adminDetails.preferences.toObject(),
     language,
        theme,
        notifications,
}
  const updatedAdmin = await User.findByIdAndUpdate(
    user._id,
    {
      "adminDetails.preferences": updatedDetails
      
    },
    { new: true, runValidators: true }
  );

  if (!updatedAdmin) {
    return res.status(404).json({ success: false, message: "Admin not found" });
  }
  res.status(200).json({
    success: true,
    message: "Preferences updated successfully",
    preferences: updatedAdmin.adminDetails.preferences,
  });
});
