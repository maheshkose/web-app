import express from "express";
import { config } from "dotenv";
import mongoose from "mongoose";
import { db_connection } from "./Database/database_connection.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import { errorMiddleware } from "./Middleware/errorMiddleware.js";
import recipeRouter from "./Routes/recipeRoutes.js";
import userRouter from "./Routes/user_Routes.js";
import router from "./Routes/ClientRoutes.js";
import adminRouter from "./Routes/adminRoutes.js";
import orderRouter from "./Routes/ordersRoute.js";
import cartRouter from "./Routes/CartRoutes.js";
import logWorkoutRouter from "./Routes/logworkout.js";

const app = express();

//dotenv configeration
config({ path: "./config/config.env" });

//mongodb connection
db_connection();

//cors config
app.use(
    cors({
        origin:[process.env.FRONTEND_URI, process.env.ADMIN_URI, 'http://localhost:5173','http://localhost:5174'],
        methods:["GET","POST","DELETE","PUT"],
        credentials:true,
    })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(
    fileUpload({
        useTempFiles:true,
        tempFileDir:'/temp'
    })
);

//router 
app.get('/',async (req,res) => {
    res.status(200).json({
        success:true,
        message:"web app backend is live"
    })
});
app.use('/api/meals/recipe',recipeRouter);
app.use('/api/user',userRouter);
app.use('/api/client',router);
app.use('/api/admin',adminRouter);
app.use('/api/order',orderRouter);
app.use('/api/cart',cartRouter);
app.use('/api/logworkout',logWorkoutRouter);

//errorMiddleware
app.use(errorMiddleware);
export default app;