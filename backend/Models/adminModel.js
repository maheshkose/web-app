import mongoose from "mongoose";

const preferencesSchema = new mongoose.Schema(
  {
    language: {
      type: String,
      enum: ["En"],
      default:'En'
    },
    theme: {
      type: String,
      enum: ["Dark", "Light"],
      default:"Dark"
    },
    notifications: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);
const adminSchema = new mongoose.Schema({
 
  phone: {
    type: String,
    required: false,
    match: [/^\d{10}$/, "Phone must contain exactly 10 digits"]
  },
  accessLevel: {
    type: String,
    required: false,
    enum: ["Full", "Trainer", "GymOnly", "MealsOnly"],
  },
  preferences: {
    type:preferencesSchema,
    default:{}
  },
  activityStats: {
    membersManaged: {
      type: Number,
      default: 0,
    },
    mealsCreated: {
      type: Number,
      default: 0,
    },
    ordersProcessed: {
      type: Number,
      default: 0,
    },
    trainersOnboarded: {
      type: Number,
      default: 0,
    },
  },
  avatar: {
    public_id: {
      type: String,
      default: "default_avatar_id",
    },
    url: {
      type: String,
      default: "https://yourcdn.com/default-avatar.png",
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  lastLogin: {
    type: Date,
    default: Date.now,
  },
});





export default adminSchema;
