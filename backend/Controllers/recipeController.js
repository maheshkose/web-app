import catchAsyncError from "../Middleware/cathAscynerror.js";
import ErrorHandler from "../Middleware/errorHandler.js";
import { Recipe } from "../Models/RecipeModel.js";
import { v2 as cloudinary } from "cloudinary";

export const addRecipe = catchAsyncError(async (req, res, next) => {
  //imgurl
  if (!req.files || Object.keys(req.files).length === 0) {
    return next(new ErrorHandler("Recipe Image Required", 400));
  }

  const imgUrl = req.files?.imgUrl;
  const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedFormats.includes(imgUrl.mimetype)) {
    return next(new ErrorHandler("file format not supported", 400));
  }

  //general details
  const {
    title,
    details,
    instructions,
    ingredients,
    macros,
    calories,
    price,
    // micros, // Uncomment if you're using micros later
  } = req.body;

  const parsedIngredients = JSON.parse(ingredients);
  const parsedMacros = JSON.parse(macros);

  if (
    !title?.trim() ||
    !instructions?.trim() ||
    !details?.trim()||
    !Array.isArray(parsedIngredients) ||
    parsedIngredients.length === 0 ||
    !parsedMacros?.carbohydrates ||
    !parsedMacros?.protein ||
    !parsedMacros?.fats ||
    !calories?.trim()||
    !price?.trim()
  ) {
    return next(new ErrorHandler("Please fill all required fields", 400));
  }

  const cloudinaryResponse = await cloudinary.uploader.upload(
    imgUrl.tempFilePath
  );

  if (!cloudinaryResponse || cloudinaryResponse.error) {
    console.log(
      "cloudinary Error",
      cloudinaryResponse.error || "unknwon cloudinary error"
    );
  }

  const recipe = await Recipe.create({
    title,
    instructions,
    details,
    ingredients: parsedIngredients,
    macros: parsedMacros,
    calories,
    price,
    imgUrl: {
      public_id: cloudinaryResponse.public_id,
      url: cloudinaryResponse.secure_url,
    },
  });

  res.status(200).json({
    success: true,
    message: "Recipe added successfully",
    recipe,
  });
});

export const getAllRecipes = catchAsyncError(async (req, res, next) => {
  const recipes = await Recipe.find();
  if (recipes.length === 0) {
    return next(new ErrorHandler("No Recipe Exists ", 400));
  }
  res.status(200).json({
    success: true,
    message: "Recipes found",
    recipes,
  });
});
export const getRecipeById = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const recipe = await Recipe.findById(id);
  if (!recipe) {
    return next(new ErrorHandler(" Recipe not found ", 400));
  }
  res.status(200).json({
    success: true,
    message: "Recipe found",
    recipe,
  });
});

export const editRecipe = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  //imgurl
  if (!req.files || Object.keys(req.files).length === 0) {
    return next(new ErrorHandler("Recipe Image Required", 400));
  }

  const imgUrl = req.files?.imgUrl;
  const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedFormats.includes(imgUrl.mimetype)) {
    return next(new ErrorHandler("file format not supported", 400));
  }

  const {
    title,
    instructions,
    ingredients,
    details,
    macros,
    calories,
    price
    // micros, // Uncomment if you're using micros later
  } = req.body;

  const parsedIngredients = JSON.parse(ingredients);
  const parsedMacros = JSON.parse(macros);
  if (
    !title?.trim() ||
    !instructions?.trim() ||
    !Array.isArray(parsedIngredients) ||
    parsedIngredients.length === 0 ||
    !parsedMacros?.carbohydrates ||
    !parsedMacros?.protein ||
    !parsedMacros?.fats ||
    !calories?.trim()||
    !price?.trim()
  ) {
    return next(new ErrorHandler("Please fill all required fields", 400));
  }

  const cloudinaryResponse = await cloudinary.uploader.upload(
    imgUrl.tempFilePath
  );

  if (!cloudinaryResponse || cloudinaryResponse.error) {
    console.log(
      "cloudinary Error",
      cloudinaryResponse.error || "unknwon cloudinary error"
    );
  }

  const recipe = await Recipe.findByIdAndUpdate(
    id,
    {
      title,
      instructions,
      details,
      ingredients: parsedIngredients,
      macros: parsedMacros,
      calories,
      price,
      imgUrl: {
        public_id: cloudinaryResponse.public_id,
        url: cloudinaryResponse.secure_url,
      },
    },
    { new: true, runValidators: true }
  );

  if (!recipe) {
    return next(new ErrorHandler("recipe with id not found ", 404));
  }
  res.status(200).json({
    success: true,
    message: "Recipe updated successfully",
    recipe,
  });
});

export const deleteRecipe = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;

  const recipe = await Recipe.findByIdAndDelete(id);

  if (!recipe) {
    return next(new ErrorHandler("recipe with id not found ", 404));
  }

  res.status(200).json({
    success: true,
    message: "Recipe deleted successfully",
  });
});