import express from "express";
import {
  addfitnessGoal,
  changeProfileImage,
  createClient,
  getAllClients,
  getClientById,
  updateBMI,
  updateBodyFat,
  updateClient,
  updateClientPersonalInfo,
  updateFitnessGoal,
  updateGirth,
  updateStrengthTrend,
  updateWeightTrend,
  
  
} from "../Controllers/clientController.js";
import { isClientAuthenticated } from "../Middleware/Authenticate.js";

const router = express.Router();

// Create a new client
router.post("/createClient", isClientAuthenticated, createClient);

// Get all clients
router.get("/getAllClients", getAllClients);

// Get a single client by ID
router.get("/getClientById/:id", getClientById);

// Update a client
router.put("/updateClient", updateClient);
// update client profile image
router.put('/updateProfileImage',isClientAuthenticated,changeProfileImage);
//update client personal info
 router.put('/updatePersonalInfo',isClientAuthenticated,updateClientPersonalInfo);
 //updaet fitness goals
 router.put('/updateFitnessGoals',isClientAuthenticated,updateFitnessGoal);
 //add fitness goals
router.post('/addFitnessGoals',isClientAuthenticated,addfitnessGoal);


// progress Tarcker routes can be added here
router.put('/updateWeightTrend',isClientAuthenticated,updateWeightTrend);
router.put('/updateBodyFat',isClientAuthenticated,updateBodyFat);
router.put('/updateGirth',isClientAuthenticated,updateGirth);
router.put('/updateBMI',isClientAuthenticated,updateBMI);
router.put('/updateStrengthTrend',isClientAuthenticated,updateStrengthTrend);

export default router;
