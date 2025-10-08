import express from "express";
import { addRecipe, deleteRecipe, editRecipe, getAllRecipes, getRecipeById } from "../Controllers/recipeController.js";


const recipeRouter = express.Router();

//add recipe
recipeRouter.post('/add',addRecipe);
//getAll recipe
recipeRouter.get('/getall', getAllRecipes);
//get recipe by id
recipeRouter.get('/get/:id',getRecipeById );
//edit recipe by id
recipeRouter.put('/edit/:id', editRecipe)
//delete recipe by id
recipeRouter.delete('/delete/:id', deleteRecipe)

export default recipeRouter;