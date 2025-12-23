import mongoose from "mongoose";
import catchAsyncError from "../Middleware/cathAscynerror.js";
import ErrorHandler from "../Middleware/errorHandler.js";
import Order from "../Models/order_module.js";
import { Recipe } from "../Models/RecipeModel.js";

export const addOrder = catchAsyncError(async (req, res, next) => {
  const { items, amount, address, paymentType } = req.body;

  if (!items || !amount || !address || !paymentType) {
    return next(new ErrorHandler("Fill all fields", 400));
  }
  let parsedItems;
  let parsedAddress;
  try {
    parsedItems = JSON.parse(items);
    parsedAddress = JSON.parse(address);
  } catch (error) {
    return next(
      new ErrorHandler("Invalid JSON format in items or address", 400)
    );
  }

  if (parsedItems.length === 0) {
    return next(new ErrorHandler("Order must contain at least one item", 400));
  }

  const requiredFields = [
    "phone",
    "landmark",
    "street",
    "city",
    "state",
    "postalCode",
    "country",
  ];

  for (const field of requiredFields) {
    if (!parsedAddress[field]) {
      return next(new ErrorHandler(`Missing address field: ${field}`, 400));
    }
  }
  if (parsedAddress.phone.length != 10) {
    return next(new ErrorHandler(`phone must contain 10 digits`, 400));
  }
  const order = await Order.create({
    userId: req.user._id,
    items: parsedItems,
    amount,
    address: parsedAddress,
    paymentType,
  });
  res.status(200).json({
    success: true,
    message: "Order added successfully",
    order,
  });
});

export const getAllOrders = catchAsyncError(async (req, res, next) => {
  const allOrders = await Order.find().sort({ createdAt: -1 });
  if (!allOrders || allOrders.length === 0) {
    return next(new ErrorHandler("no orders found", 400));
  }

  const enrichedOrdersWithfood = async () => {
    const enrichedOrders = await Promise.all(
      allOrders.map(async (order) => {
        const enrichedItems = await Promise.all(
          order.items.map(async (food) => {
            const foodItem = await Recipe.findById(food.foodId);
            if (!foodItem) {
              return { ...food.toObject(), foodItem: null };
            }
            return { ...food.toObject(), foodItem: foodItem.toObject() };
          })
        );
        return { ...order.toObject(), items: enrichedItems };
      })
    );
    return enrichedOrders;
  };
  const enrichedOrders = await enrichedOrdersWithfood();
  res.status(200).json({
    success: true,
    message: "Orders fetched successfully",
    orders: enrichedOrders,
  });
});
export const getOrderById = catchAsyncError(async (req, res, next) => {
  const { id } = req.param;
  const order = await Order.findById(id);
  if (!order) {
    return next(new ErrorHandler("order not found", 400));
  }
  res.status(200).json({
    success: true,
    message: "Order fetched successfully",
    order,
  });
});
export const updateOrderStatus = catchAsyncError(async (req, res, next) => {
  const { id, status } = req.body;
  let order = await Order.findById(id);
  if (!order) {
    return next(new ErrorHandler("Orders does not found", 403));
  }
  if (order.status === "Cancelled") {
    return next(new ErrorHandler("Cancelled orders can't be modified", 403));
  }
  if (order.status === "Delivered") {
    return next(new ErrorHandler("Delivered orders can't be modified", 403));
  }
  const statusArray = [
    "Order Processing",
    "Order Confiremed",
    "Food Processing",
    "On The Way",
    "Delivered",
    "Cancelled",
  ];
  if (!statusArray.includes(status)) {
    return next(new ErrorHandler("Invalid status value", 400));
  }

  order = await Order.findByIdAndUpdate(id, { status: status }, { new: true });
  if (!order) {
    return next(new ErrorHandler("Order not found", 404));
  }
  res.status(200).json({
    success: true,
    message: "Order status updated successfully",
    order,
  });
});
export const cancelOrder = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  // console.log('id',mongoose.Types.ObjectId.isValid(id));

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ErrorHandler("Invalid order ID", 400));
  }
  let order = await Order.findById(id);
  if (!order) {
    return next(new ErrorHandler("Order not found", 404));
  }
  const isCancelationTimeOver =
    new Date(order.createdAt).getTime() + 60 * 60 * 1000 > Date.now();
  if (isCancelationTimeOver) {
    return next(new ErrorHandler("Cancelation time is over", 404));
  }
  if (order.status === "Cancelled") {
    return next(new ErrorHandler("Order is already cancelled", 400));
  }
   if (order.status === "Delivered") {
    return next(new ErrorHandler("Delivered orders can't be modified", 403));
  }
  order = await Order.findByIdAndUpdate(
    id,
    { status: "Cancelled" },
    { new: true }
  );
  if (!order) {
    return next(new ErrorHandler("Order not found", 404));
  }
  res.status(200).json({
    success: true,
    message: "Order cancled successfully",
    order,
  });
});
export const editOrderById = catchAsyncError(async (req, res, next) => {
  const { id } = req.body;
  const order = await Order.findById(id);
  if (!order) {
    return next(new ErrorHandler("order not found", 400));
  }
  res.status(200).json({
    success: true,
    message: "Order fetched successfully",
    order,
  });
});
// export const getUserOrderById = catchAsyncError(async (req,res,next) => {
//     const user = req.user;
//     let orders = await Order.find({userId:user._id});
//     if (!orders && orders.length === 0) {
//         next(new ErrorHandler('no orders',400));
//     }

//     // const enrichOrdersWithFoodItems = async () => {
//     //     const enrichOrders = await Promise.all(
//     //         orders.map(async(order)=>{
//     //             const enrichitems = await Promise.all(
//     //                 order.items.map(async (food) => {
//     //                     const foodItem = await Recipe.findById(food.foodId);
//     //                     return {...food,foodItem}
//     //                 })
//     //             )
//     //             return {...order,items:enrichitems}
//     //         })
//     //     )
//     //     console.log('enrichOrders',enrichOrders);

//     //     return enrichOrders;
//     // }
// //     const enrichOrdersWithFoodItems = async () => {
// //   const enrichedOrders = await Promise.all(
// //     orders.map(async (order) => {
// //       const enrichedItems = await Promise.all(
// //         order.items.map(async (food) => {
// //           const foodItem = await Recipe.findById(food.foodId);
// //           return { ...food, foodItem };
// //         })
// //       );
// //       return { ...order, items: enrichedItems };
// //     })
// //   );

// //   return enrichedOrders;
// // };

// const enrichOrdersWithFoodItems = async () => {
//     const enrichedOrders = orders.map(async(order)=>{
//         const enrichedItems =await Promise.all(order.items.map(async (item) => {
//             const foodItem = await Recipe.findById(item.foodId);

//             console.log({...item,foodItem:foodItem});

//             return {...item,foodItem:foodItem}
//         }))

//         return {...order,items:enrichedItems}
//     })
//     return enrichedOrders;
// }

//     orders = await enrichOrdersWithFoodItems();

//     res.status(200).json({
//         success:true,
//         message:"orders fetched successfuly",
//         orders
//     })
// })

export const getUserOrderById = catchAsyncError(async (req, res, next) => {
  const user = req.user;
  let orders = await Order.find({ userId: user._id });

  if (!orders || orders.length === 0) {
    return next(new ErrorHandler("No orders found", 400));
  }

  const enrichOrdersWithFoodItems = async () => {
    const enrichedOrders = await Promise.all(
      orders.map(async (order) => {
        const enrichedItems = await Promise.all(
          order.items.map(async (item) => {
            const foodItem = await Recipe.findById(item.foodId);
            return { ...item._doc, foodItem }; // Use item._doc to avoid Mongoose metadata
          })
        );
        return { ...order._doc, items: enrichedItems }; // Same here
      })
    );
    return enrichedOrders;
  };

  orders = await enrichOrdersWithFoodItems();
  orders.reverse();
  res.status(200).json({
    success: true,
    message: "Orders fetched successfully",
    orders,
  });
});
