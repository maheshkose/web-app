
import catchAsyncError from "../Middleware/cathAscynerror.js";
import ErrorHandler from "../Middleware/errorHandler.js";
import Cart from "../Models/cartModel.js";
import { Recipe } from "../Models/RecipeModel.js";

export const addToCart = catchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const { foodId } = req.body;

  const foodItem = await Recipe.findById(foodId);

  if (!foodItem) {
    return next(
      new ErrorHandler("Food item with this id does not found ", 400)
    );
  }
  let userCart = await Cart.findOne({ userId: userId });
  if (!userCart) {
    userCart = await Cart.create({
      userId,
      items: [],
    });
  }
  // console.log("userCart",userCart);

  let found = false;
  for (const item of userCart.items) {
    if (item.foodId.toString() === foodId) {
      item.quantity += 1;
      found = true;
      break;
    }
  }
  const foodItemObj = foodItem.toObject();
 
  if (!found) {
    userCart.items.push({ foodId, quantity: 1, foodItem:foodItemObj });
  }
 
  userCart.amount += parseInt(foodItem.price);
  await userCart.save();

  res.status(200).json({
    success: true,
    message: "food item added to cart",
    cart:userCart,
  });
});

export const removeFromCart = catchAsyncError(async (req, res, next) => {
  const userId = req.user._id;
  const { foodId } = req.body;

  const userCart = await Cart.findOne({ userId });
  if (!userCart) {
    return next(new ErrorHandler("Your cart is already empty", 400));
  }
  const foodItem = await Recipe.findById(foodId);
  if (!foodItem) {
    return next(new ErrorHandler("Food item not found", 400));
  }
  let found = false;
  for (const item of userCart.items) {
    if (item.foodId.toString() === foodId) {
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        userCart.items = userCart.items.filter(
          (i) => i.foodId.toString() !== foodId
        );
      }
      userCart.amount = Math.max(0, userCart.amount - foodItem.price);
      found = true;
      break;
    }
  }

  if (!found) {
    return next(new ErrorHandler("Item not found in cart", 404));
  }

  await userCart.save();

  res.status(200).json({
    success: true,
    message: "food item removed from cart",
    cart:userCart,
  });
});

export const getCart = catchAsyncError(async (req, res, next) => {
  const userId = req.user._id;

  const userCart = await Cart.findOne({ userId: userId });
  if (!userCart) {
    return next(new ErrorHandler("Your cart is  empty", 400));
  }
  const enrichedItems = await Promise.all(
    userCart.items.map(async(item)=>{
         const recipe = await Recipe.findById(item.foodId);
         return {
            ...item.toObject(),
           foodItem:recipe,
         }
    })
  )

//  console.log("enrichedItems",enrichedItems);
 const cartResponse = {
    _id:userCart._id,
    userId:userCart.userId,
    amount:userCart.amount,
    items:enrichedItems,
     createdAt: userCart.createdAt,
  updatedAt: userCart.updatedAt
 }
 

  res.status(200).json({
    success: true,
    message: "cart fetched successfully",
    cart:cartResponse
  });
});

export const deleteCart = catchAsyncError(async (req,res,next) => {
    const userId = req.user._id;

  let userCart = await Cart.findByIdAndDelete({ userId});
  if (!userCart) {
    return next(new ErrorHandler("Your cart is  empty", 400));
  }
  

  res.status(200).json({
    success: true,
    message: "cart deleted successfully",
    cart:userCart
  });
})