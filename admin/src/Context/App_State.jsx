import React, { useState } from 'react'
import App_Context from './App_Context'
import axios from "axios";
import { useEffect } from 'react';


const App_State = (props) => {
  const [currentState, setcurrentState] = useState("Gym");//"Gym""Meal"
const [recipeById, setRecipeById] = useState({});
const [spinner, setSpinner] = useState(false);
const [isAuthenticate, setIsAuthenticate] = useState(false);
  const apiUrl = 'http://localhost:3000/api';
  // const apiUrl = 'https://web-app-dypx.onrender.com/api';
  //recipe functions

  const admin = {
  name: "Mahesh Sharma",
  email: "mahesh@gymbeyondmuscles.com",
  phone: "+91-9876543210",
  role: "admin",
  accessLevel: "full",
  avatar: "/logo.png",
  createdAt: "2024-11-15T10:30:00.000Z",
  lastLogin: "2025-08-30T08:45:00.000Z",

  preferences: {
    language: "en",         // UI language preference
    theme: "dark",          // Theme setting: 'light' or 'dark'
    notifications: true     // Whether notifications are enabled
  },

  activityStats: {
    membersManaged: 120,     // Total gym members managed
    mealsCreated: 45,        // Number of diet meals created
    ordersProcessed: 310,    // Total orders handled
    trainersOnboarded: 7     // Trainers added to the system
  }
};

  const addRecipe = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.post(`${apiUrl}/meals/recipe/add`,data,{withCredentials:true})
      console.log("respone",response);
      setSpinner(false);
      return response;
      
    } catch (error) {
      setSpinner(false);
      console.log("error",error);
      return error
    }
  }
  const getAllRecipe = async () => {
    setSpinner(true);
    try {
      
      const response = await axios.get(`${apiUrl}/meals/recipe/getAll`,{withCredentials:true})
      console.log("respone",response);
      setSpinner(false)
      return response;
      
    } catch (error) {
      setSpinner(false)
      console.log("error",error);
      return error
    }
  }
  const getRecipeById = async (id) => {
    setSpinner(true);
    try {
      const response = await axios.get(`${apiUrl}/meals/recipe/get/${id}`,{withCredentials:true})
      console.log("respone",response);
      setSpinner(false);
      return response;
      
    } catch (error) {
      setSpinner(false);
      console.log("error",error);
      return error
    }
  }
  const editRecipeById = async (id,data) => {
    setSpinner(true);
    try {
      const response = await axios.put(`${apiUrl}/meals/recipe/edit/${id}`,data, {withCredentials:true})
      console.log("respone",response);
      setSpinner(false);
      return response;
      
    } catch (error) {
      setSpinner(false);
      console.log("error",error);
      return error
    }
  }
  const deleteRecipeById = async (id) => {
    setSpinner(true);
    try {
      const response = await axios.delete(`${apiUrl}/meals/recipe/delete/${id}`,{withCredentials:true})
      console.log("respone",response);
      setSpinner(false);
      return response;
      
    } catch (error) {
      setSpinner(false);
      console.log("error",error);
      return error
    }
  }


  const register = async (data) => {
    setSpinner(true)
    try {
      const response = await axios.post(`${apiUrl}/user/admin/register`,data,{
        withCredentials:true
      })
      return response;
    } catch (error) {
      return error
    }finally{
      setSpinner(false)
    }
  }

  const login = async (data) => {
    setSpinner(true)
    try {
      const response = await axios.post(`${apiUrl}/user/admin/login`,data,{
        withCredentials:true
      })
      setIsAuthenticate(true);
      return response;
    } catch (error) {
      return error
    }finally{
      setSpinner(false)
    }
  }

  const logout = async (data) => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/user/admin/logout`,{
        withCredentials:true
      })
      setIsAuthenticate(false)
      return response;
    } catch (error) {
      return error
    }finally{
      setSpinner(false)
    }
  }
   const getAdminDetails = async () => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/user/admindetails`,{
        withCredentials:true
      })
     setIsAuthenticate(true);
      return response;
    } catch (error) {
      setIsAuthenticate(false);
      return error
    }finally{
      setSpinner(false)
    }
  }

  const editAdminPreferences = async (data) => {
    setSpinner(true)
    try {
      const response = await axios.put(`${apiUrl}/admin/editadminpreferences`,data,{
        withCredentials:true
      });
      setSpinner(false);
      return response
    } catch (error) {
      return error
    }
    finally{
      setSpinner(false)
    }
  }
    const editAdmindetails = async (data) => {
    setSpinner(true)
    try {
      const response = await axios.put(`${apiUrl}/admin/editadmindetails`,data,{
        withCredentials:true
      });
      setSpinner(false);
      return response
    } catch (error) {
      return error
    }
    finally{
      setSpinner(false)
    }
  }
  

  const getAllOrders = async () => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/order/getall`,{
        withCredentials:true
      });
      setSpinner(false);
      return response
    } catch (error) {
      return error
    }
    finally{
      setSpinner(false)
    }
  }
  const getOrderById = async (id) => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/order/getorder/:${id}`,{
        withCredentials:true
      });
      setSpinner(false);
      return response
    } catch (error) {
      return error
    }
    finally{
      setSpinner(false)
    }
  }
   const updateOrderStatus = async (data) => {
    setSpinner(true)
    try {
      const response = await axios.put(`${apiUrl}/order/updateorderstatus`,data,{
        withCredentials:true
      });
      setSpinner(false);
      return response
    } catch (error) {
      return error
    }
    finally{
      setSpinner(false)
    }
  }

  useEffect(() => {
    getAdminDetails();
  }, [])
  
  
  const contextValues = {
    currentState, setcurrentState,addRecipe,getAllRecipe,getRecipeById,editRecipeById,deleteRecipeById,recipeById, setRecipeById,spinner, setSpinner,register,login,logout,admin,editAdminPreferences,editAdmindetails,getAllOrders,getOrderById,updateOrderStatus,isAuthenticate,setIsAuthenticate
  }
  return (
    <App_Context.Provider value={contextValues}>{props.children}</App_Context.Provider>
  )
}

export default App_State