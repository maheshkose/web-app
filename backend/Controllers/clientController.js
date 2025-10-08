import catchAsyncError from "../Middleware/cathAscynerror.js";
import {Client} from "../Models/clientSchema.js";


// Create a new client
export const createClient = catchAsyncError(async (req, res) => {
  const clientdata = {...req.body,userId:req.user._id};
    
  const newClient = new Client(clientdata);
  const savedClient = await newClient.save();
  res.status(201).json({
    success: true,
    message: "Client created successfully",
    client: savedClient,
  });
});

// Get all clients
export const getAllClients = catchAsyncError(async (req, res) => {
  const clients = await Client.find().sort({ createdAt: -1 });
  res.status(200).json(clients);
});

// Get a single client by ID
export const getClientById = catchAsyncError(async (req, res) => {
  const client = await Client.findById(req.params.id);
  if (!client) return res.status(404).json({ message: "Client not found" });
  res.status(200).json(client);
});

// Update a client
export const updateClient = catchAsyncError(async (req, res) => {
  const updatedClient = await Client.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!updatedClient) return res.status(404).json({ message: "Client not found" });
  res.status(200).json(updatedClient);
});

// Delete a client
export const deleteClient = catchAsyncError(async (req, res) => {
  const deletedClient = await Client.findByIdAndDelete(req.params.id);
  if (!deletedClient) return res.status(404).json({ message: "Client not found" });
  res.status(200).json({ message: "Client deleted successfully" });
});
