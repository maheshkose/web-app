import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    unique: true,
    required: [true, "Title is required"],
    minlength: [3, "Title must contain at least 3 characters"],
  },
  details: {
    type: String,
    required: [true, "Details are required"],
    minlength: [3, "Details must contain at least 3 characters"],
  },
  instructions: {
    type: String,
    required: [true, "Instructions are required"],
    minlength: [3, "Instructions must contain at least 3 characters"],
  },
// ingredients=[{name:"pot",qty:"90"}]
  ingredients: [
    {
      name: {
        type: String,
        required: [true, "Ingredient name is required"],
      },
      qty: {
        type: String,
        required: [true, "Ingredient quantity is required"],
      },
    },
  ],

  imgUrl: {
    public_id: {
      type: String,
      required: [true, "Image public_id is required"],
    },
    url: {
      type: String,
      required: [true, "Image URL is required"],
    },
  },

  macros: {
    carbohydrates: {
      type: String,
      default: "0",
    },
    protein: {
      type: String,
      default: "0",
    },
    fats: {
      type: String,
      default: "0",
    },
  },

  calories: {
    type: String,
    required: [true, "Calories must be defined"],
  },
  price:{
    type: String,
    required: [true, "price must be defined"],
  }

  // Optional micros field for future expansion
  // micros: {
  //   vitaminA: String,
  //   iron: String,
  //   calcium: String,
  // },

}, { timestamps: true });


export const Recipe  = mongoose.model("Recipe",recipeSchema);