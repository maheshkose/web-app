import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        foodId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Recipe",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        price: { type: Number},
      },
    ],
    amount: {
      type: Number,
      required: true,
    },
    address: {
      phone: { type: String, required: true },
      landmark: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true, default: "Betul" },
      state: { type: String, required: true, default: "MP" },
      postalCode: { type: String, required: true, default: "460001" },
      country: { type: String, default: "India" },
    },

    status: {
      type: String,
      enum: ["Order Processing","Order Confiremed","Food Processing", "On The Way", "Delivered", "Cancelled"],
      default: "Order Processing",
    },
    date: {
      type: Date,
      default: Date.now(),
    },
    paymentType: {
      type: String,
      enum: ["Cash On Delivery", "Online Payment", "UPI"],
      default: "Cash On Delivery",
    },
    payment: {
      type: Boolean,
      default: false,
    },
    paymentDetails: {
      transactionId: { type: String },
      provider: { type: String }, // e.g., Razorpay, Stripe
      status: { type: String }, // e.g., "Success", "Failed"
    },
    notes: { type: String, trim: true },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
