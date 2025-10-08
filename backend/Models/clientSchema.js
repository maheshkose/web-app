// export const client = {
//   name: "Mahesh",
//   avatarUrl: "/images/logo.png",
//   age: 28,
//   gender: "Male",
//   height: 175,
//   weight: 68,
//   activityLevel: "Moderate",
//   goal: "Lean Muscle Gain",
//   goalType: "Muscle Gain",
//   target: "72 kg",
//   timeline: "3 months",
//   motivation: "Strong body, sharp mind.",
//   mealPlan: {
//     name: "High Protein Vegetarian",
//     calories: 2200,
//     protein: 150,
//     carbs: 180,
//     fats: 70
//   },
//   progress: {
//     weightTrend: "68 → 70 kg",
//     workouts: 24,
//     beforeAfter: {
//       before: "/before.jpg",
//       after: "/after.jpg"
//     }
//   },
//   appointments: [
//     { date: "Aug 5", doctor: "Dr. Fitwell" },
//     { date: "Aug 12", doctor: "Dr. Nutrition" }
//   ],
//   feed: ["Push harder than yesterday", "Protein is your best friend"]
// };





import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  personalInfo: {
    name: { type: String },
    avatarUrl: { type: String, default: "/default-avatar.png" },
    age: { type: Number },
    gender: { type: String, enum: ["Male", "Female", "Other"] },
    height: { type: Number }, // in cm
    weight: { type: Number }, // in kg
    idealWeight:{type: Number},
    activityLevel: {
      type: String,
      enum: ["Sedentary", "Light", "Moderate", "Active", "Very Active"],
    },
  },

  fitnessGoals: {
    goal: { type: String }, // e.g. Lean Muscle Gain
    goalType: { type: String }, // e.g. Muscle Gain
    target: { type: String }, // e.g. "72 kg"
    timeline: { type: String }, // e.g. "3 months"
    motivation: { type: String },
  },

  mealPlan: {
    name: { type: String },
    calories: { type: Number },
    protein: { type: Number },
    carbs: { type: Number },
    fats: { type: Number },
  },

  progressTracker: {
    weightTrend: { type: String }, // e.g. "68 → 70 kg"
    workouts: { type: Number, default: 0 },
    beforeAfter: {
      before: { type: String },
      after: { type: String },
    },
  },

  appointments: [
    {
      date: { type: String },
      doctor: { type: String },
    },
  ],

  feed: [{ type: String }], // motivational quotes

}, { timestamps: true });

export const Client = mongoose.model("Client",clientSchema);