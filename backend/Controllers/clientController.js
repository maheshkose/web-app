import catchAsyncError from "../Middleware/cathAscynerror.js";
import ErrorHandler from "../Middleware/errorHandler.js";
import { Client } from "../Models/clientSchema.js";
import { User } from "../Models/User.js";
import cloudinary from 'cloudinary';

// Create a new client
export const createClient = catchAsyncError(async (req, res) => {
  const clientdata = { ...req.body, userId: req.user._id };

  const newClient = new Client(clientdata);
  const savedClient = await newClient.save();
  res.status(201).json({
    success: true,
    message: "Client created successfully",
    client: savedClient,
  });
});

// Get all clients
export const getAllClients = catchAsyncError(async (req, res) => {
  const clients = await Client.find().sort({ createdAt: -1 });
  res.status(200).json(clients);
});

// Get a single client by ID
export const getClientById = catchAsyncError(async (req, res) => {
  const client = await Client.findById(req.params.id);
  if (!client) return res.status(404).json({ message: "Client not found" });
  res.status(200).json(client);
});

// Update a client
export const updateClient = catchAsyncError(async (req, res, next) => {
  const data = req.body;
  console.log("data", data);

  const user = req.user;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { client: data },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "client upadated succecfully",
    client: updatedClient,
  });
});
export const updateClientPersonalInfo = catchAsyncError(async (req, res, next) => {
  const data = req.body;
  console.log("data", data);

  const user = req.user;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { "client.personalInfo": data },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "client upadated succecfully",
    client: updatedClient,
  });
});

export const changeProfileImage = catchAsyncError(async (req, res, next) => {
  //imgurl
  if (!req.files || Object.keys(req.files).length === 0) {
    return next(new ErrorHandler("Profile Image Required", 400));
  }

  const imgUrl = req.files?.imgUrl;
  const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedFormats.includes(imgUrl.mimetype)) {
    return next(new ErrorHandler("file format not supported", 400));
  }

  const cloudinaryResponse = await cloudinary.uploader.upload(imgUrl.tempFilePath);
  if (!cloudinaryResponse || cloudinaryResponse.error) {
    console.log('cloudinary Error',cloudinaryResponse.error);
    return next(new ErrorHandler("Image upload failed", 400));
  }

 

  const user = await User.findByIdAndUpdate(req.user._id,{"client.personalInfo.avatarUrl":cloudinaryResponse.secure_url},{new:true})
   if (!user) {
    return next(new ErrorHandler("User not found in database", 400));
  }

  res.status(200).json({
    success: true,
    message: "client profile upadated succecfully",
    user: user,
  })
});

export const addfitnessGoal = catchAsyncError(async (req, res, next) => {
  const { goal } = req.body;

  const user = req.user;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { "client.fitnessGoals.goal": goal },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "client fitness goal upadated succecfully",
    client: updatedClient,
  });

});

export const updateFitnessGoal = catchAsyncError(async (req, res, next) => {
  const { goal } = req.body;
  const user = req.user;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { "client.fitnessGoals.goal": goal },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "client fitness goal upadated succecfully",
    client: updatedClient,
  });
});

export const updateMealPlan = catchAsyncError(async (req, res, next) => {
  const data = req.body;
  const user = req.user;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { "client.mealPlan": data },
    {
      new: true,
    }
  );
});

export const updateWeightTrend= catchAsyncError(async (req,res,next) => {
  const { weight } = req.body;
  const user = req.user;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { $push: { "client.progressTracker.weightTrend":{ weight} } },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "Weight trend updated successfully",
    client: updatedClient,
  });
});

export const updateBodyFat= catchAsyncError(async (req,res,next) => {
  const { bodyFatEntry } = req.body;
  const user = req.user;  
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { $push: { "client.progressTracker.bodyFat": bodyFatEntry } },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "Body Fat entry updated successfully",
    client: updatedClient,
  });
});
export const updateGirth= catchAsyncError(async (req,res,next) => {
  const { girthEntry,type } = req.body;
  const user = req.user;  
  const updateField = `client.progressTracker.Girth.${type}`;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { $push: { [updateField]: girthEntry } },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "Girth entry updated successfully",
    client: updatedClient,
  });

});
export const updateStrengthTrend= catchAsyncError(async (req,res,next) => {
  const { strengthEntry, exercise } = req.body;
  const user = req.user;  
  const updateField = `client.progressTracker.strengthtrends.${exercise}`;
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { $push: { [updateField]: strengthEntry } },  
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "Strength trend updated successfully",
    client: updatedClient,
  });
});

export const updateBMI= catchAsyncError(async (req,res,next) => {
  const { bmi } = req.body;
  const user = req.user;  
  const updatedClient = await User.findByIdAndUpdate(
    user._id,
    { "client.progressTracker.BMI": bmi },
    {
      new: true,
    }
  );
  if (!updatedClient) {
    return next(new ErrorHandler("Client Not found"), 400);
  }
  res.status(200).json({
    success: true,
    message: "BMI updated successfully",
    client: updatedClient,
  });
});


