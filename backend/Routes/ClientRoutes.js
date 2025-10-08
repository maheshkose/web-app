import express from "express";
import {
  createClient,
  getAllClients,
  getClientById,
  updateClient,
  deleteClient,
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
router.put("/updateClient/:id", updateClient);

// Delete a client
router.delete("/deleteClient/:id", deleteClient);

export default router;
