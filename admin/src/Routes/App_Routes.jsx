import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "../Pages/Gym/Dashboard/Dashboard";
import List from "../Pages/Meals/List/List";
import Profile from "../Pages/Profile/Profile";
import Orders from "../Pages/Meals/Orders/Orders";

import Appointments from "../Pages/Gym/Appointments/Appointments";
import DietPlans from "../Pages/Gym/DietPlans/DietPlans";
import Members from "../Pages/Gym/Members/Members";
import Reports from "../Pages/Gym/Reports/Reports";
import Settings from "../Pages/Gym/Settings/Settings";
import Trainers from "../Pages/Gym/Trainers/Trainers";
import WorkoutPlans from "../Pages/Gym/WorkoutPlans/WorkoutPlans";
import Add from "../Pages/Meals/Add/Add";
import RecipeDetails from "../Components/RecipeDetails/RecipeDetails";
import App_Context from "../Context/App_Context";
import EditRecipe from "../Components/EditRecipe/EditRecipe";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import Logout from "../Components/Logout/Logout";
import EditProfile from "../Components/EditProfile/EditProfile";
import Preferences from "../Components/Preferences/Preferences";


const App_Routes = () => {
  const {recipeById} = useContext(App_Context);
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/admin/appointments" element={<Appointments />} />
        <Route path="/admin/dietPlans" element={<DietPlans />} />
        <Route path="/admin/members" element={<Members />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="/admin/settings" element={<Settings />} />
        <Route path="/admin/trainers" element={<Trainers />} />
        <Route path="/admin/workoutplans" element={<WorkoutPlans />} />



        <Route path="/meals/list" element={<List />} />
        <Route path="/meals/profile" element={<Profile />} />
        <Route path="/meals/orders" element={<Orders />} />
        <Route path="/meals/add" element={<Add />} />
        <Route path="/meals/recipedetails" element={<RecipeDetails recipe={recipeById} />} />
        <Route path="/meals/editrecipe" element={<EditRecipe recipe={recipeById} />} />

        <Route path="/profile" element={<Profile />}/>
        <Route path="/profile/edit-profile" element={<EditProfile />}/>
        <Route path="/profile/preferences" element={<Preferences />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/logout" element={<Logout />}/>

      </Routes>
    </>
  );
};

export default App_Routes;
