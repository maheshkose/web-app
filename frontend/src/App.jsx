import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Meals from "./pages/Meals";
import { ToastContainer, toast, Bounce } from "react-toastify";
import RecipeForm from "./Components/RecipeForm";
import Recipe_details from "./Components/Recipe_details";
import Edit_Recipe from "./Components/Edit_Recipe";
import Profile from "./pages/Profile";
import Navbar from "./Components/Navbar";
import App_context from "../Context/App_context";
import Spinner from "./Components/Spinner/Spinner";
import AddOrderForm from "./pages/placeorder/AddOrder";
import Cart from "./pages/Cart/Cart";
import AddOrderByCart from "./pages/placeorder/AddOrderByCart";
import Orders from "./pages/Orders/Orders";
import Gototop from "./Components/GotoTop/Gototop";
import './App.css'
import LogWorkout from "./Components/ClientPofile/LogWorkout/LogWorkout";
import Workouts from "./Components/ClientPofile/workouts/Workouts";
import Birthday from "./pages/placeorder/Birthday/Birthday";
const App = () => {

  return (
    <div className="app">
      <Router>
       
        {/* <Navbar />
        <Gototop />
           <Spinner /> */}
        <Routes>
          <Route path="/" element={<Birthday />} />
          {/* <Route path="/" element={<Home />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/meals/addrecipe" element={<RecipeForm />} />
          <Route path="/meals/recipedetails/:id" element={<Recipe_details />} />
          <Route path="/meals/editrecipe/:id" element={<Edit_Recipe />} />
          <Route path="/meals/addorder" element={<AddOrderForm />} />
          <Route path="/meals/addorderbycart" element={<AddOrderByCart />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/logworkout" element={<LogWorkout />} />
          <Route path="/workouts" element={<Workouts />} /> */}

        </Routes>
        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={true}
          rtl={false}
          pauseOnFocusLoss={false}
          draggable={true}
          pauseOnHover={true}
          theme="light"
          transition={Bounce}
        />
      </Router>
    </div>
  );
};

export default App;
