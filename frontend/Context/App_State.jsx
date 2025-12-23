import React, { useEffect } from "react";
import App_context from "./App_context";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { client } from "./client.js";

const App_State = (props) => {
  const apiUrl = "http://localhost:3000/api";
  // const apiUrl = "https://web-app-dypx.onrender.com/api";
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setuser] = useState({});
  
  const [isLoggedIn, setisLoggedIn] = useState(false);
  const [flag, setflag] = useState(true);
  const [navNum, setnavNum] = useState(1);
  const [spinner, setSpinner] = useState(true);
  const [cart, setCart] = useState([]);
   const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [itemToBuy, setitemToBuy] = useState({
    id:"",
    quantity:""
  })
  const addToCart = async (foodId) => {
    setSpinner(true)
    try {
      const response = await axios.post(`${apiUrl}/cart/addtocart`,{foodId},{withCredentials:true});
      setCart(response?.data?.cart?.items ||[])
      console.log("add to cart response",response);
      return response
      
    } catch (error) {
      console.log("add to cart error",error);
      return error
    }finally{
      setSpinner(false)
    }
  }
   const removeFromCart = async (foodId) => {
    setSpinner(true)
    try {
      const response = await axios.post(`${apiUrl}/cart/removefromcart`,{foodId},{withCredentials:true});
      setCart(response?.data?.cart?.items ||[])
      console.log("remove from cart response",response);
      return response
      
    } catch (error) {
      console.log("remove from cart error",error);
      return error
    }finally{
      setSpinner(false)
    }
  }
   const getCart = async () => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/cart/getcart`,{withCredentials:true});
      console.log("get cart response",response);
      setCart(response?.data?.cart?.items ||[])
       console.log("get cart response",response);
      return response
      
    } catch (error) {
      console.log("get cart error",error);
      return error
    }finally{
      setSpinner(false)
    }
  }
  const deleteCart = async () => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/cart/deletecart`,{withCredentials:true});
      console.log("delete cart response",response);
      return response
      
    } catch (error) {
      console.log("delete cart error",error);
      return error
    }finally{
      setSpinner(false)
    }
  }

  //client
    const clientdetails = async () => {
      try {
        const response = await axios.get(`${apiUrl}/user/clientdetails`, {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        });
        setuser(response?.data?.user);
        console.log('user',response?.data?.user);
        
        setIsAuthenticated(true);
      } catch (error) {
        setIsAuthenticated(false);
      }
    };
  useEffect(() => {
    const fn = async () => {
      await clientdetails();
    }
    fn();
    
  }, []);

  const register = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.post(
        `${apiUrl}/user/client/register`,
        data,
        {
          withCredentials: true,
        }
      );
      console.log("response", response);
      return response;
    } catch (error) {
      console.log("error", error);
      return error;
    } finally {
      setSpinner(false);
    }
  };
  const login = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.post(`${apiUrl}/user/client/login`, data, {
        withCredentials: true,
      });
      console.log("response", response);
      return response;
    } catch (error) {
      console.log("error", error);
      return error;
    } finally {
      setSpinner(false);
    }
  };

  const logout = async () => {
    setSpinner(true);
    try {
      const response = await axios.get(`${apiUrl}/user/client/logout`, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };
  const changeProfileImage = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.put(`${apiUrl}/client/updateProfileImage`,data ,{
        withCredentials: true,
      });
      console.log("changeProfileImage",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };
  const editPersonalprofileImage = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.put(`${apiUrl}/client/updateProfileImage`,data ,{
        withCredentials: true,
      });
      console.log("editPersonalInfo",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };
  const editPersonalInfo = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.put(`${apiUrl}/client/updatePersonalInfo`,data ,{
        withCredentials: true,
      });
      console.log("updatePersonalInfo",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };

    const updateFitnessGoals = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.put(`${apiUrl}/client/updateFitnessGoals`,data ,{
        withCredentials: true,
      });
      console.log("updateFitnessGoals",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };
      const addFitnessGoals = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.put(`${apiUrl}/client/addFitnessGoals`,data ,{
        withCredentials: true,
      });
      console.log("addFitnessGoals",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };

      const logWorkout = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.post(`${apiUrl}/logworkout/logworkout`,data ,{
        withCredentials: true,
      });
      console.log("logworkout",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };
      const getLogWorkoutsOfClient = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.get(`${apiUrl}/logworkout/getLogWorkoutsOfClient`,{
        withCredentials: true,
      });
      console.log("getLogWorkoutsOfClient",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };
     const getLogWorkoutByDate = async (date) => {
    setSpinner(true);
    try {
      const response = await axios.get(`${apiUrl}/logworkout//getLogWorkoutByDate/${date}`,{
        withCredentials: true,
      });
      console.log("/getLogWorkoutByDate/:date",response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };

  const getAll = async () => {
    setSpinner(true);
    try {
      const response = await axios.get(`${apiUrl}/meals/recipe/getall`, {
        withCredentials: true,
      });
      console.log("response", response);
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };
  const getRecipeById = async (id) => {
    setSpinner(true);
    try {
      const response = await axios.get(`${apiUrl}/meals/recipe/get/${id}`, {
        withCredentials: true,
      });
      console.log("response", response);
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };

  const addOrder = async (data) => {
    setSpinner(true);
    try {
      const response = await axios.post(`${apiUrl}/order/add`,data,{withCredentials:true});
      console.log("response from addOrder",response);
      return response
       
    } catch (error) {
      return error
    }finally{
      setSpinner(false)
    }
  }
   const getUserOrders = async () => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/order/userorders`,{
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
   const cancelOrder = async (id) => {
    setSpinner(true)
    try {
      const response = await axios.get(`${apiUrl}/order/cancellorder/${id}`,{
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


  //progress tracker updates

const editProgressTracker = async (route,data) => {
    setSpinner(true);
    try {
      const response = await axios.put(`${apiUrl}/client/${route}`,data ,{
        withCredentials: true,
      });
      console.log(`${route}`,response)
      return response;
    } catch (error) {
      return error;
    } finally {
      setSpinner(false);
    }
  };

useEffect(() => {
  getCart();
}, [])

  return (
    <App_context.Provider
      value={{
        register,
        login,
        isAuthenticated,
        setIsAuthenticated,
        flag,
        setflag,
        client,
        navNum,
        setnavNum,
        logout,
        getAll,
        getRecipeById,
        spinner,
        setSpinner,
        addToCart,
        removeFromCart,
        cart,
        itemToBuy, setitemToBuy,
        addOrder,
        getCart,
        deleteCart,
        getUserOrders,
        cancelOrder,showProfileMenu, setShowProfileMenu,
        user,
        clientdetails,
        changeProfileImage,
        editPersonalInfo,
        updateFitnessGoals,
        addFitnessGoals,
        logWorkout,
        getLogWorkoutsOfClient,
        getLogWorkoutByDate,
        editProgressTracker,
      }}
    >
      {props.children}
    </App_context.Provider>
  );
};

export default App_State;
